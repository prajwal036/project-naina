"use client";

import { useEffect, useState } from "react";
import {
  TrendingUp,
  Users,
  BedDouble,
  IndianRupee,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

function StatCard({ icon: Icon, label, value, sub, color = "amber" }) {
  const colors = {
    amber: "text-amber-400 bg-amber-400/10",
    green: "text-emerald-400 bg-emerald-400/10",
    blue: "text-blue-400 bg-blue-400/10",
    purple: "text-purple-400 bg-purple-400/10",
  };
  return (
    <div className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl p-6 flex flex-col gap-4 hover:border-white/10 transition-colors">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon size={18} />
        </div>
        <span className="text-white/20 text-xs">{sub}</span>
      </div>
      <div>
        <p className="text-white/50 text-sm mb-1">{label}</p>
        <p className="text-white text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    confirmed: "bg-emerald-500/15 text-emerald-400",
    pending: "bg-amber-500/15 text-amber-400",
    declined: "bg-red-500/15 text-red-400",
    cancelled: "bg-white/[0.06] text-white/40",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${map[status] || map.cancelled}`}>
      {status}
    </span>
  );
}

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard/stats")
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-white/[0.06] rounded-lg" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-white/[0.04] rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const { stats, recentBookings = [], recentUsers = [] } = data || {};

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-white text-2xl font-bold">Overview</h1>
        <p className="text-white/40 text-sm mt-1">
          Welcome back, Admin. Here&apos;s what&apos;s happening.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={CalendarCheck}
          label="Total Bookings"
          value={stats?.totalBookings ?? 0}
          sub="All time"
          color="amber"
        />
        <StatCard
          icon={TrendingUp}
          label="Confirmed"
          value={stats?.confirmedBookings ?? 0}
          sub="Paid"
          color="green"
        />
        <StatCard
          icon={IndianRupee}
          label="Revenue"
          value={`₹${((stats?.totalRevenue ?? 0) / 1000).toFixed(1)}k`}
          sub="Confirmed only"
          color="blue"
        />
        <StatCard
          icon={Users}
          label="Users"
          value={stats?.totalUsers ?? 0}
          sub="Registered"
          color="purple"
        />
      </div>

      {/* Two columns: recent bookings + recent users */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <div className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
            <h2 className="text-white font-semibold text-sm">Recent Bookings</h2>
            <Link
              href="/dashboard/bookings"
              className="text-amber-400 text-xs flex items-center gap-1 hover:text-amber-300"
            >
              View all <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {recentBookings.length === 0 ? (
              <p className="text-white/30 text-sm p-6">No bookings yet.</p>
            ) : (
              recentBookings.map((b) => (
                <div key={b._id} className="flex items-center justify-between px-6 py-3">
                  <div>
                    <p className="text-white text-sm font-medium">
                      {b.guestDetails?.firstName} {b.guestDetails?.lastName}
                    </p>
                    <p className="text-white/40 text-xs mt-0.5">
                      {b.cottage_id?.name ?? "—"} · {b.nights}N
                    </p>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={b.status} />
                    <p className="text-white/40 text-xs mt-1">₹{b.price?.toLocaleString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
            <h2 className="text-white font-semibold text-sm">Recent Users</h2>
            <span className="text-white/30 text-xs">{stats?.totalUsers ?? 0} total</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {recentUsers.length === 0 ? (
              <p className="text-white/30 text-sm p-6">No users yet.</p>
            ) : (
              recentUsers.map((u) => (
                <div key={u._id} className="flex items-center justify-between px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-white/[0.06] flex items-center justify-center text-white/60 text-xs font-bold uppercase">
                      {u.name?.[0]}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{u.name}</p>
                      <p className="text-white/40 text-xs">{u.email}</p>
                    </div>
                  </div>
                  {u.isAdmin && (
                    <span className="text-amber-400 text-[10px] bg-amber-500/10 px-2 py-0.5 rounded-full">
                      Admin
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
