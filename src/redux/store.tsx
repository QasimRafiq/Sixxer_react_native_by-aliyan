// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/slices/authSlice";
import homeSlice from "./slices/homeSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    home: homeSlice,
  },
});
export type RootState = ReturnType<typeof store.getState>;

export default store;
