import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as serviceAPI from "../../services/api.jsx";

// Helper: normalize id (_id -> id)
const withId = item => ({ ...item, id: item.id ?? item._id ?? item.slug });
const normList = (arr = []) => arr.map(withId);

// Thunks: TRẢ về "data thật" dùng được ngay (response.data.data)
export const fetchServices = createAsyncThunk("services/fetchServices", async (_, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getAllServices();
    return res?.data ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
  }
});

export const fetchServiceById = createAsyncThunk("services/fetchServiceById", async (id, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getServiceById(id);
    return res?.data?.data ?? null; // object
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch service");
  }
});

export const createService = createAsyncThunk("services/createService", async (serviceData, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.createService(serviceData);
    return res?.data?.data ?? null;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to create service");
  }
});

export const updateService = createAsyncThunk("services/updateService", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.updateService(id, data);
    return res?.data?.data ?? null;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to update service");
  }
});

export const deleteService = createAsyncThunk("services/deleteService", async (id, { rejectWithValue }) => {
  try {
    await serviceAPI.deleteService(id);
    return id; // trả về id đã xoá
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete service");
  }
});

export const searchServices = createAsyncThunk("services/searchServices", async (keyword, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.searchServices(keyword);
    return res?.data?.data ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to search services");
  }
});

export const filterServicesByPrice = createAsyncThunk("services/filterServicesByPrice", async ({ minPrice, maxPrice }, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.filterServicesByPrice(minPrice, maxPrice);
    return res?.data?.data ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to filter services");
  }
});

export const fetchPriceStatistics = createAsyncThunk("services/fetchPriceStatistics", async (_, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getPriceStatistics();
    return res?.data?.data ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch statistics");
  }
});

// Initial state
const initialState = {
  services: [],
  currentService: null,
  statistics: [],
  loading: false,
  error: null,
  searchResults: [],
  isSearching: false,
  searchKeyword: "",
  filters: { minPrice: null, maxPrice: null },
};

const serviceSlice = createSlice({
  name: "services",
  initialState,
  reducers: {
    clearError: state => {
      state.error = null;
    },
    clearCurrentService: state => {
      state.currentService = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: state => {
      state.filters = { minPrice: null, maxPrice: null };
      state.searchKeyword = "";
      state.searchResults = [];
      state.isSearching = false; // <-- thêm
    },
    setSearchKeyword: (state, action) => {
      state.searchKeyword = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      // Fetch all services
      .addCase(fetchServices.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = normList(action.payload);
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch by ID
      .addCase(fetchServiceById.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentService = action.payload ? withId(action.payload) : null;
      })
      .addCase(fetchServiceById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createService.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createService.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) state.services.unshift(withId(action.payload));
      })
      .addCase(createService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateService.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateService.fulfilled, (state, action) => {
        state.loading = false;
        const updated = withId(action.payload);
        const idx = state.services.findIndex(s => s.id === updated.id);
        if (idx !== -1) state.services[idx] = updated;
        state.currentService = updated;
      })
      .addCase(updateService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteService.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteService.fulfilled, (state, action) => {
        state.loading = false;
        state.services = state.services.filter(s => s.id !== action.payload && s._id !== action.payload);
      })
      .addCase(deleteService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Search
      .addCase(searchServices.pending, state => {
        state.isSearching = true;
        state.error = null;
        state.searchResults = []; // clear kết quả cũ
      })
      .addCase(searchServices.fulfilled, (state, action) => {
        state.isSearching = false;
        state.searchResults = normList(action.payload);
      })
      .addCase(searchServices.rejected, (state, action) => {
        state.isSearching = false;
        state.error = action.payload;
      })

      // Filter by price (ghi đè list gốc — nếu muốn tách list lọc riêng, đổi chỗ này)
      .addCase(filterServicesByPrice.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(filterServicesByPrice.fulfilled, (state, action) => {
        state.loading = false;
        state.services = normList(action.payload);
      })
      .addCase(filterServicesByPrice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Statistics
      .addCase(fetchPriceStatistics.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPriceStatistics.fulfilled, (state, action) => {
        state.loading = false;
        state.statistics = action.payload ?? [];
      })
      .addCase(fetchPriceStatistics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearCurrentService, setFilters, clearFilters, setSearchKeyword } = serviceSlice.actions;

export default serviceSlice.reducer;
