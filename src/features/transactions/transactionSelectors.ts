import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";
import type { Transaction } from "./transactionTypes";

export const selectTransactions = (state: RootState) =>
  state.transactions.data as Transaction[];

export const selectKPI = createSelector(
  [selectTransactions],
  (transactions) => {
    const successfulTx = transactions.filter(
      (t) => t.detail.transaction_status === "settlement",
    );

    const totalRevenue = successfulTx.reduce(
      (sum, t) => sum + t.payment.amount,
      0,
    );

    const success = successfulTx.length;

    const cancel = transactions.filter(
      (t) => t.detail.transaction_status === "cancel",
    ).length;

    return {
      totalRevenue,
      success,
      cancel,
      totalTx: transactions.length,
    };
  },
);

export const selectTopProducts = createSelector(
  [selectTransactions],
  (transactions) => {
    const map: Record<string, number> = {};

    transactions.forEach((t) => {
      const name = t.product.name;
      map[name] = (map[name] || 0) + 1;
    });

    return Object.entries(map)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 10);
  },
);
