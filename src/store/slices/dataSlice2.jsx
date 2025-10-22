import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as serviceAPI from "../../services/api.jsx";

export const getDueSoon = createAsyncThunk("data/getduesoon", async (month, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getDueSoon(month);
    return res ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
  }
});

export const getAllDossiList = createAsyncThunk("data/getDossiList", async (month, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getDossiList(month); 
    return res ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
  }
});

const initialState = {
  data2: [],
  loading: false,
  error: null,
};

const dataSlice2 = createSlice({
  name: "data2",
  initialState,
  reducers: {
    clearError: state => {
      state.error = null;
    },
    clearCurrentService: state => {
      state.currentService = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getDueSoon.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDueSoon.fulfilled, (state, action) => {
        state.loading = false;
        state.data2 = action.payload;
      })
      .addCase(getDueSoon.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearCurrentService } = dataSlice2.actions;

export default dataSlice2.reducer;
