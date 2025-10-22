import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as serviceAPI from "../../services/api.jsx";

export const fetchData = createAsyncThunk("data/fetchData", async (month, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getDataStatistics(month);
    return res ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
  }
});

export const getData = createAsyncThunk("data/getData", async (month, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getDataFromDVC(month);
    return res.data ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
  }
});

export const getDataStatistical = createAsyncThunk("data/getDataStatistical", async (_, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getDataStatistical();
    return res ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
  }
});

const initialState = {
  data: [],
  dataHoSo: [],
  statistical: [],
  loading: false,
  loadingData: false,
  loadingStatis: false,

  error: null,
};

const dataSlice = createSlice({
  name: "statistics",
  initialState,
  reducers: {
    clearError: state => {
      state.error = null;
    },
    clearCurrentService: state => {
      state.currentService = null;
    },
    resetData: state => {
      state.data = [];
      state.dataHoSo = [];
      state.statistical = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchData.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getData.pending, state => {
        state.loadingData = true;
        state.error = null;
      })
      .addCase(getData.fulfilled, (state, action) => {
        state.loadingData = false;
        state.dataHoSo = action.payload;
      })
      .addCase(getData.rejected, (state, action) => {
        state.loadingData = false;
        state.error = action.payload;
      })
      .addCase(getDataStatistical.pending, state => {
        state.loadingStatis = true;
        state.error = null;
      })
      .addCase(getDataStatistical.fulfilled, (state, action) => {
        state.loadingStatis = false;
        state.statistical = action.payload;
      })
      .addCase(getDataStatistical.rejected, (state, action) => {
        state.loadingStatis = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearCurrentService, resetData } = dataSlice.actions;

export default dataSlice.reducer;
