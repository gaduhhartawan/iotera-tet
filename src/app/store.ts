import { configureStore } from "@reduxjs/toolkit";
import transactionReducer from "../features/transactions/transactionSlice";
import deviceLogReducer from "../features/deviceLogs/deviceLogSlice";

export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
    deviceLogs: deviceLogReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
