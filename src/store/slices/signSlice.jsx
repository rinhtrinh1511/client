import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as serviceAPI from "../../services/api.jsx";

export const checkSign = createAsyncThunk("sign/checkSign", async ({ id, name }, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.checkSign(id, name);
    return res ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
  }
});

const initialState = {
  sign: [],
  loading: false,
  error: null,
};

const signSlice = createSlice({
  name: "sign",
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
      .addCase(checkSign.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkSign.fulfilled, (state, action) => {
        state.loading = false;
        state.sign = action.payload;
      })
      .addCase(checkSign.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearCurrentService } = signSlice.actions;

export default signSlice.reducer;
