import { createSlice, createAsyncThunk, configureStore } from "@reduxjs/toolkit";
import * as serviceAPI from "../../services/api.jsx";

export const loginThunk = createAsyncThunk("auth/login", async ({ email, password, navigate, remember = true }, { dispatch, rejectWithValue }) => {
  try {
    const res = await serviceAPI.authLogin({ email, password });

    if (res.isOk) {
      if (remember) {
        localStorage.setItem("isOK", res.isOk);
        localStorage.setItem("sessionExpiresAt", res.expires_in);
      } else {
        localStorage.removeItem("isOK");
        localStorage.removeItem("sessionExpiresAt");
      }

      // Không cần gọi checkAuth() vì login response đã có thông tin user
      // Chỉ cần set thông tin user từ response
      if (res.data) {
        dispatch(setUserInfo(res.data));
      }

      if (typeof navigate === "function") {
        navigate("/");
      }
      return res;
    } else {
      return rejectWithValue(res.message || "Thông tin đăng nhập không chính xác");
    }
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || "Đăng nhập thất bại");
  }
});
export const checkAuth = createAsyncThunk("auth/check", async (_, { rejectWithValue, getState }) => {
  try {
    // Kiểm tra nếu đã có thông tin user và chưa hết hạn
    const state = getState();
    const currentTime = Date.now();
    const sessionExpiresAt = localStorage.getItem("sessionExpiresAt");

    if (state.auth.info?.data && sessionExpiresAt && currentTime < parseInt(sessionExpiresAt)) {
      // Nếu đã có thông tin và chưa hết hạn, không cần gọi API
      return state.auth.info;
    }

    const res = await serviceAPI.authCheck();
    return res ?? [];
  } catch (err) {
    // Nếu checkAuth fail, clear localStorage
    localStorage.removeItem("isOK");
    localStorage.removeItem("sessionExpiresAt");
    return rejectWithValue("không thể lấy data");
  }
});

export const clearAuth = createAsyncThunk("auth/clear", async (_, { dispatch, rejectWithValue }) => {
  try {
    const res = await serviceAPI.logout();
    dispatch(resetInfo());
    return res ?? [];
  } catch (err) {
    return rejectWithValue("loi logout");
    // return rejectWithValue(err.response?.data?.error || "Failed to fetch services");
  }
});
const initialState = {
  data: [],
  info: [],
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: state => {
      state.error = null;
    },
    clearCurrentService: state => {
      state.currentService = null;
    },
    setUserInfo: (state, action) => {
      state.info = action.payload;
      state.loading = false;
      state.error = null;
    },
    resetInfo: state => {
      state.data = [];
      state.dataHoSo = [];
      state.info = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(checkAuth.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.info = action.payload;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(clearAuth.pending, state => {
        state.loading = true;
      })
      .addCase(clearAuth.fulfilled, state => {
        // Reset tất cả về initial state
        state.data = [];
        state.dataHoSo = [];
        state.info = [];
        state.loading = false;
        state.error = null;
        // Hoặc return initialState để reset toàn bộ
      })
      .addCase(clearAuth.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearCurrentService, setUserInfo, resetInfo } = authSlice.actions;

export default authSlice.reducer;
