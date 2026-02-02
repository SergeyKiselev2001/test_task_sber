import { configureStore } from "@reduxjs/toolkit";
import optionsReducer from "./mySlice";

export const store = configureStore({
  reducer: {
    mySlice: optionsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;