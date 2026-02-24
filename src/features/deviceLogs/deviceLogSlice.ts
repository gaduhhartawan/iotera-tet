import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { DeviceLog } from "./deviceLogTypes";
import { deviceApi } from "../../services/api";

interface DeviceLogState {
  data: DeviceLog[];
  loading: boolean;
  error: string | null;
}

const initialState: DeviceLogState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchDeviceLogs = createAsyncThunk<
  DeviceLog[],
  void,
  { rejectValue: string }
>("deviceLogs/fetch", async (_, { rejectWithValue }) => {
  try {
    const response = await deviceApi.post("/1000000021/data");

    const rawData = response.data;

    if (!rawData || typeof rawData !== "object") {
      throw new Error("Invalid device log format");
    }

    // 🔥 convert object → array
    const logsArray = Object.values(rawData) as DeviceLog[];

    // 🔥 clean dan parsing log string
    const formattedLogs = logsArray.map((device) => {
      const cleanLog =
        device.log
          ?.replace(/^b\"/, "")
          .replace(/\"$/, "")
          .replace(/\\n/g, "\n")
          .replace(/\\t/g, "") ?? "";

      return {
        ...device,
        parsedLogs: cleanLog.split("\n"),
      };
    });

    return formattedLogs;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data || error.message || "Gagal ambil device log",
    );
  }
});

const deviceLogSlice = createSlice({
  name: "deviceLogs",
  initialState,
  reducers: {
    clearLogs: (state) => {
      state.data = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeviceLogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDeviceLogs.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDeviceLogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Terjadi kesalahan";
      });
  },
});

export const { clearLogs } = deviceLogSlice.actions;

export default deviceLogSlice.reducer;
