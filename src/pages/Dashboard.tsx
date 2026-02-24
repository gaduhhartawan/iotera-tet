import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { useState, useMemo } from "react";

import {
  selectKPI,
  selectTopProducts,
} from "@/features/transactions/transactionSelectors";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Card, CardContent, CardTitle } from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import DeviceLogs from "./DeviceLogs";

const Dashboard = () => {
  const { data, loading } = useSelector(
    (state: RootState) => state.transactions,
  );

  const { totalRevenue, success, cancel, totalTx } = useSelector(selectKPI);

  const topProducts = useSelector(selectTopProducts);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  }, [data, currentPage]);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 space-y-4 h-full">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Dashboard</h2>

        <Button variant="outline">Logout</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="rounded-2xl shadow">
          <CardTitle className="px-6 pt-4 text-sm text-muted-foreground">
            Total Revenue
          </CardTitle>
          <CardContent className="px-6 pb-6">
            <p className="text-2xl font-bold">
              Rp {totalRevenue.toLocaleString("id-ID")}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardTitle className="px-6 pt-4 text-sm text-muted-foreground">
            Success
          </CardTitle>
          <CardContent className="px-6 pb-6">
            <p className="text-2xl font-bold text-green-600">{success}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardTitle className="px-6 pt-4 text-sm text-muted-foreground">
            Cancel
          </CardTitle>
          <CardContent className="px-6 pb-6">
            <p className="text-2xl font-bold text-red-600">{cancel}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardTitle className="px-6 pt-4 text-sm text-muted-foreground">
            Total Transactions
          </CardTitle>
          <CardContent className="px-6 pb-6">
            <p className="text-2xl font-bold">{totalTx}</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between gap-2 h-full">
        <div className="w-[70%] h-auto">
          <Card className="w-full rounded-2xl shadow">
            <CardTitle className="px-6 text-lg font-semibold">
              Transactions
            </CardTitle>

            <CardContent className="px-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[150px]">Order ID</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Payment</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {paginatedData.map((trx, idx) => (
                    <TableRow key={`${trx.detail.order_id}-${idx}`}>
                      <TableCell className="font-medium">
                        {trx.detail.order_id}
                      </TableCell>
                      <TableCell>{trx.product.name}</TableCell>
                      <TableCell>{trx.detail.transaction_status}</TableCell>
                      <TableCell className="text-right">
                        {trx.payment.method}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex justify-end gap-2 items-center mt-6">
                <Button
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => goToPage(currentPage - 1)}
                >
                  Previous
                </Button>

                <Button
                  variant="outline"
                  disabled={currentPage === totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                >
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-[30%]">
          <Card className="rounded-2xl shadow ">
            <CardTitle className="px-6 text-lg font-semibold">
              Top 10 Products
            </CardTitle>

            <CardContent className="px-6 pb-3">
              <Table>
                <TableCaption className="pt-3">
                  A list of your top 10 selling products.
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead className="text-right">Sold</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {topProducts.map((product) => (
                    <TableRow key={product.name}>
                      <TableCell>{product.name}</TableCell>
                      <TableCell className="text-right font-semibold">
                        {product.total}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
      <DeviceLogs />
    </div>
  );
};

export default Dashboard;
