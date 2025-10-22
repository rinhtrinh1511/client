import axios from "axios";
// Base URL configuration - React.js sử dụng process.env thay vì import.meta.env
const API_BASE_URL = "http://localhost:8080/api";

// Cache và request tracking
const requestCache = new Map();
const pendingRequests = new Map();

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 seconds
  withCredentials: true,
});

// Request interceptor với caching và deduplication
api.interceptors.request.use(
  config => {
    // Tạo cache key từ URL và params
    const cacheKey = `${config.method}:${config.url}:${JSON.stringify(config.params || {})}:${JSON.stringify(config.data || {})}`;

    // Kiểm tra cache (chỉ cho GET requests)
    if (config.method === "get" && requestCache.has(cacheKey)) {
      const cachedData = requestCache.get(cacheKey);
      const now = Date.now();

      // Cache valid trong 5 phút
      if (now - cachedData.timestamp < 5 * 60 * 1000) {
        return Promise.reject({
          isCached: true,
          data: cachedData.data,
          config,
        });
      }
    }

    // Kiểm tra pending requests để tránh duplicate calls
    if (pendingRequests.has(cacheKey)) {
      return pendingRequests.get(cacheKey);
    }

    // Tạo AbortController cho request cancellation
    const abortController = new AbortController();
    config.signal = abortController.signal;
    config.cacheKey = cacheKey;

    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Response interceptor với caching và cleanup
api.interceptors.response.use(
  response => {
    const config = response.config;

    // Cache GET responses
    if (config.method === "get" && config.cacheKey) {
      requestCache.set(config.cacheKey, {
        data: response.data,
        timestamp: Date.now(),
      });
    }

    // Cleanup pending requests
    if (config.cacheKey && pendingRequests.has(config.cacheKey)) {
      pendingRequests.delete(config.cacheKey);
    }

    return response.data;
  },
  error => {
    // Handle cached responses
    if (error.isCached) {
      return Promise.resolve(error.data);
    }

    // Handle common errors
    if (error.response?.status === 401) {
      localStorage.clear();
      if (!window.location.pathname.includes("/signin") && !window.location.pathname.includes("/login")) {
        window.location.href = "/signin";
      }
    }

    // Cleanup pending requests on error
    if (error.config?.cacheKey && pendingRequests.has(error.config.cacheKey)) {
      pendingRequests.delete(error.config.cacheKey);
    }

    return Promise.reject(error);
  }
);

// Utility functions
export const clearCache = () => {
  requestCache.clear();
};

export const clearPendingRequests = () => {
  pendingRequests.forEach((request, key) => {
    if (request.cancel) {
      request.cancel();
    }
  });
  pendingRequests.clear();
};

// Debounce function
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    return new Promise((resolve, reject) => {
      timeoutId = setTimeout(async () => {
        try {
          const result = await func(...args);
          resolve(result);
        } catch (error) {
          reject(error);
        }
      }, delay);
    });
  };
};

// API Service Functions
export const getAllServices = () => {
  return api.get("/services");
};

export const getServiceById = id => {
  return api.get(`/services/${id}`);
};

export const createService = serviceData => {
  return api.post("/services", serviceData);
};

export const updateService = (id, serviceData) => {
  return api.put(`/services/${id}`, serviceData);
};

export const deleteService = id => {
  return api.delete(`/services/${id}`);
};

export const searchServices = debounce(keyword => {
  return api.get(`/services/search/${encodeURIComponent(keyword)}`);
}, 300);

export const filterServicesByPrice = (minPrice, maxPrice) => {
  return api.get(`/services/filter/price/${minPrice}/${maxPrice}`);
};

export const getPriceStatistics = () => {
  return api.get("/services/statistics/price");
};
/// data
export const getDataStatistics = debounce(month => {
  return api.post("/v1/data", { month });
}, 500);

export const getDataFromDVC = month => {
  return api.post("/v1/getdata", { month });
};
export const getDataStatistical = () => {
  return api.get("/v1/getallstatic");
};

export const getDueSoon = month => {
  return api.post("/v1/duesoon", { month });
};

export const getDossiList = (month, type) => {
  return api.post("/v1/dossilist", { month, type });
};

export const getScore = id => {
  return api.post("/v1/getscore", { id });
};

// login
export const authLogin = data => {
  return api.post("/v1/login", data);
};

export const logout = () => {
  return api.get("/v1/logout");
};

export const authCheck = () => {
  return api.get("/v1/check");
};

export const checkSign = (id, name) => {
  return api.post("/v1/checksign", { id, name });
};
// Utility function to handle file uploads (if needed later)
export const uploadFile = (file, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);

  return api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: progressEvent => {
      if (onProgress) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(percentCompleted);
      }
    },
  });
};

export default api;
