import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as serviceAPI from "../../services/api.jsx";

export const getScore = createAsyncThunk("data/score", async (id, { rejectWithValue }) => {
  try {
    const res = await serviceAPI.getScore(id);
    return res ?? [];
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
  }
});

const initialState = {
  score: [],
  loading: false,
  error: null,
};

const scoreSlice = createSlice({
  name: "score",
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
      .addCase(getScore.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getScore.fulfilled, (state, action) => {
        state.loading = false;
        state.score = action.payload;
      })
      .addCase(getScore.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearCurrentService } = scoreSlice.actions;

export default scoreSlice.reducer;
