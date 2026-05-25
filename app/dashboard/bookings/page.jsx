"use client";

import { useEffect, useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";

function StatusBadge({ status }) {
  const map = {
    confirmed: "bg-emerald-500/15 text-emerald-400",
    pending: "bg-amber-500/15 text-amber-400",
    declined: "bg-red-500/15 text-red-400",
    cancelled: "bg-white/[0.06] text-white/40",
  };
  return (
    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${map[status] || map.cancelled}`}>
      {status}
    </span>
  );
}

function PaidBadge({ isPaid }) {
  return (
    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${isPaid ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
      {isPaid ? "Paid" : "Unpaid"}
    </span>
  );
}

function fmt(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);

  useEffect(() => {
    fetch("/api/bookings?limit=200")
      .then((r) => r.json())
      .then((d) => {
        setBookings(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const columns = useMemo(
    () => [
      {
        accessorFn: (row) =>
          `${row.guestDetails?.firstName ?? ""} ${row.guestDetails?.lastName ?? ""}`.trim(),
        id: "guest",
        header: "Guest",
        cell: ({ getValue, row }) => (
          <div>
            <p className="text-white text-sm font-medium">{getValue() || "—"}</p>
            <p className="text-white/40 text-xs">{row.original.guestDetails?.email}</p>
          </div>
        ),
      },
      {
        accessorFn: (row) => row.cottage_id?.name ?? "—",
        id: "cottage",
        header: "Cottage",
        cell: ({ getValue }) => <span className="text-white/70 text-sm">{getValue()}</span>,
      },
      {
        accessorKey: "checkIn",
        header: "Check-In",
        cell: ({ getValue }) => <span className="text-white/70 text-sm">{fmt(getValue())}</span>,
      },
      {
        accessorKey: "checkOut",
        header: "Check-Out",
        cell: ({ getValue }) => <span className="text-white/70 text-sm">{fmt(getValue())}</span>,
      },
      {
        accessorKey: "nights",
        header: "Nights",
        cell: ({ getValue }) => <span className="text-white/60 text-sm">{getValue() ?? "—"}</span>,
      },
      {
        accessorKey: "guests",
        header: "Guests",
        cell: ({ getValue }) => <span className="text-white/60 text-sm">{getValue() ?? "—"}</span>,
      },
      {
        accessorKey: "price",
        header: "Total",
        cell: ({ getValue }) => (
          <span className="text-white font-medium text-sm">
            ₹{getValue()?.toLocaleString() ?? "—"}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => <StatusBadge status={getValue()} />,
      },
      {
        accessorKey: "isPaid",
        header: "Payment",
        cell: ({ getValue }) => <PaidBadge isPaid={getValue()} />,
      },
      {
        accessorKey: "createdAt",
        header: "Booked On",
        cell: ({ getValue }) => (
          <span className="text-white/40 text-xs">{fmt(getValue())}</span>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: bookings,
    columns,
    state: { globalFilter, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 20 } },
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-white text-2xl font-bold">Bookings</h1>
          <p className="text-white/40 text-sm mt-1">{bookings.length} total bookings</p>
        </div>
        {/* Global search */}
        <div className="relative w-full sm:w-auto">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search bookings..."
            className="bg-[#1a1a20] border border-white/[0.06] text-white text-sm placeholder:text-white/30 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-amber-500/50 w-full sm:w-64"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {loading ? (
            <div className="p-8 flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <table className="w-full">
              <thead>
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id} className="border-b border-white/[0.06]">
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                        className="text-left px-4 py-3 text-white/40 text-xs font-semibold uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-white/70 transition-colors select-none"
                      >
                        <div className="flex items-center gap-1.5">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <span className="text-white/20">
                              {header.column.getIsSorted() === "asc" ? (
                                <ChevronUp size={12} />
                              ) : header.column.getIsSorted() === "desc" ? (
                                <ChevronDown size={12} />
                              ) : (
                                <ChevronsUpDown size={12} />
                              )}
                            </span>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length} className="text-center text-white/30 text-sm py-16">
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row, i) => (
                    <tr
                      key={row.id}
                      className={`border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors ${
                        i % 2 === 1 ? "bg-white/[0.01]" : ""
                      }`}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="px-4 py-3 whitespace-nowrap">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {!loading && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.06]">
            <p className="text-white/30 text-xs">
              Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()} ·{" "}
              {table.getFilteredRowModel().rows.length} results
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-white/60 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-white/60 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
