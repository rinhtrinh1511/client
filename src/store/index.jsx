import { configureStore } from "@reduxjs/toolkit";
import serviceReducer from "./slices/serviceSlice";
import dataSlice from "./slices/dataSlice";
import authSlice from "./slices/authSlice";
import signSlice from "./slices/signSlice";
import dataSlice2 from "./slices/dataSlice2";
import scoreSlice from "./slices/score";

export const store = configureStore({
  reducer: {
    services: serviceReducer,
    statistics: dataSlice,
    auth: authSlice,
    sign: signSlice,
    data2: dataSlice2,
    score: scoreSlice,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
  devTools: process.env.NODE_ENV !== "production",
});
