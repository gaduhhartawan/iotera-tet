import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../services/api";
import type { Transaction } from "./transactionTypes";

interface TransactionState {
  data: Transaction[];
  loading: boolean;
  error: string | null;
}

const initialState: TransactionState = {
  data: [],
  loading: false,
  error: null,
};

export const loginAndFetchTransactions = createAsyncThunk<
  Transaction[],
  { username: string; password: string }
>("transactions/login", async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post("/login", payload);

    const transactions = Object.values(response.data.data) as Transaction[];

    return transactions.sort((a, b) => b.time.timestamp - a.time.timestamp);
  } catch (error: any) {
    return rejectWithValue(error.response?.data || "Login gagal");
  }
});

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    logout: (state) => {
      state.data = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAndFetchTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginAndFetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(loginAndFetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = transactionSlice.actions;
export default transactionSlice.reducer;
