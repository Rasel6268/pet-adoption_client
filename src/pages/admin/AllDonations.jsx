import { useQuery } from "@tanstack/react-query";
import React, { useMemo, useState } from "react";

import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import UseAxiosSecure from "../../hooks/UseAxiosSecure";

const AllDonations = () => {
  const AxiosSecure = UseAxiosSecure();
  const [sorting, setSorting] = useState([]);
  const [filterInput, setFilterInput] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: donations = [], isLoading } = useQuery({
    queryKey: ["all-donations"],
    queryFn: async () => {
      const res = await AxiosSecure.get("/alldonations");
      return res.data;
    },
  });

  const columns = useMemo(
    () => [
      {
        accessorKey: "donationId",
        header: "Donation ID",
        cell: ({ row }) => (
          <span className="font-mono text-sm">{row.original.donationId}</span>
        ),
      },
      {
        accessorKey: "email",
        header: "Donor Email",
        cell: ({ row }) => (
          <span className="text-blue-600 hover:underline">
            {row.original.email}
          </span>
        ),
      },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => (
          <span className="font-semibold">
            ${row.original.amount.toFixed(2)}
          </span>
        ),
      },
      {
        accessorKey: "transactionsId",
        header: "Transaction ID",
        cell: ({ row }) => (
          <span className="font-mono text-sm truncate max-w-[150px] inline-block">
            {row.original.transactionsId}
          </span>
        ),
      },
      {
        accessorKey: "payment_method",
        header: "Payment Method",
        cell: ({ row }) => (
          <span className="capitalize">
            {row.original.payment_method || "Unknown"}
          </span>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Date",
        cell: ({ row }) => (
          <span>
            {new Date(row.original.donation_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              row.original.status === "succeeded"
                ? "bg-green-100 text-green-800"
                : row.original.status === "pending"
                ? "bg-yellow-100 text-yellow-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            { "succeeded"}
          </span>
        ),
      },
    ],
    []
  );

  const filteredData = useMemo(() => {
    let result = donations;
    
    // Apply status filter
    if (statusFilter !== "all") {
      result = result.filter(donation => donation.status === statusFilter);
    }
    
    // Apply search filter
    if (filterInput) {
      result = result.filter((donation) => {
        return (
          donation.donationId.toLowerCase().includes(filterInput.toLowerCase()) ||
          donation.email.toLowerCase().includes(filterInput.toLowerCase()) ||
          donation.transactionsId.toLowerCase().includes(filterInput.toLowerCase()) ||
          donation.payment_method.toLowerCase().includes(filterInput.toLowerCase())
        );
      });
    }
    
    return result;
  }, [donations, filterInput, statusFilter]);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            All Donations
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {filteredData.length} {filteredData.length === 1 ? "donation" : "donations"} found
            {donations.length !== filteredData.length && (
              <span> (of {donations.length} total)</span>
            )}
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <input
              type="text"
              placeholder="Search donations..."
              value={filterInput}
              onChange={(e) => setFilterInput(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all"
            />
            <svg
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all"
          >
            <option value="all">All Statuses</option>
            <option value="succeeded">Successful</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div
                        className={`flex items-center ${
                          header.column.getCanSort()
                            ? "cursor-pointer select-none"
                            : ""
                        }`}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="ml-1 h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 15l7-7 7 7"
                              />
                            </svg>
                          ),
                          desc: (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="ml-1 h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          ),
                        }[header.column.getIsSorted()] ?? null}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="text-center py-16">
                    <div className="flex flex-col items-center justify-center">
                      <svg
                        className="w-16 h-16 text-gray-300 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <p className="text-gray-500 text-lg font-medium">
                        No donations found
                      </p>
                      <p className="text-gray-400 text-sm mt-1 max-w-md text-center">
                        {filterInput || statusFilter !== "all"
                          ? "No matching donations found with current filters"
                          : "No donations have been made yet"}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-700"
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {donations.length > 0 && (
          <div className="flex flex-col md:flex-row items-center justify-between px-6 py-4 border-t border-gray-100 gap-4">
            <div className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium">
                {table.getState().pagination.pageIndex *
                  table.getState().pagination.pageSize +
                  1}
              </span>{" "}
              to{" "}
              <span className="font-medium">
                {Math.min(
                  (table.getState().pagination.pageIndex + 1) *
                    table.getState().pagination.pageSize,
                  filteredData.length
                )}
              </span>{" "}
              of <span className="font-medium">{filteredData.length}</span>{" "}
              donations
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  !table.getCanPreviousPage()
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                }`}
              >
                Previous
              </button>
              {Array.from(
                { length: table.getPageCount() },
                (_, i) => i + 1
              ).map((number) => (
                <button
                  key={number}
                  onClick={() => table.setPageIndex(number - 1)}
                  className={`px-3 py-1 rounded-md text-sm font-medium ${
                    table.getState().pagination.pageIndex === number - 1
                      ? "bg-blue-500 text-white"
                      : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                  }`}
                >
                  {number}
                </button>
              ))}
              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  !table.getCanNextPage()
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                }`}
                >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllDonations;