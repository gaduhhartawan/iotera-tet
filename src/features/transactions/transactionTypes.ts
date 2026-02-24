export interface Transaction {
  product: {
    device_id: string;
    column: string;
    name: string;
    location: string;
    sku: string;
  };
  detail: {
    transaction_status: string;
    order_id: string;
  };
  payment: {
    amount: number;
    method: string;
    nett: number;
    detail: {
      transaction_id: string;
      transaction_status: string;
      transaction_time: string;
      order_id: string;
      issuer: string;
    };
  };
  time: {
    timestamp: number;
  };
}
