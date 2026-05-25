"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Eye, ToggleLeft, ToggleRight, Search } from "lucide-react";

function CottageCard({ cottage, onToggle }) {
  return (
    <div className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-white/10 transition-all group">
      {/* Image */}
      <div className="relative h-40 bg-white/[0.03] overflow-hidden">
        {cottage.images?.[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cottage.images[0]}
            alt={cottage.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/20 text-sm">
            No image
          </div>
        )}
        {/* Status badge */}
        <div className="absolute top-2 right-2">
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              cottage.isActive
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-white/10 text-white/40"
            }`}
          >
            {cottage.isActive ? "Active" : "Inactive"}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-white font-semibold text-sm truncate">{cottage.name}</p>
            <p className="text-white/40 text-xs mt-0.5">
              ₹{cottage.priceNum?.toLocaleString()}/night · {cottage.sleeps} guests
            </p>
          </div>
          {cottage.tag && (
            <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400">
              {cottage.tag}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <Link
            href={`/dashboard/cottages/${cottage._id}`}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs text-white/60 hover:text-white bg-white/[0.05] hover:bg-white/[0.08] py-2 rounded-lg transition-colors"
          >
            <Pencil size={12} /> Edit
          </Link>
          <button
            onClick={() => onToggle(cottage._id, cottage.isActive)}
            className={`flex-1 flex items-center justify-center gap-1.5 text-xs py-2 rounded-lg transition-colors ${
              cottage.isActive
                ? "text-red-400 hover:text-red-300 bg-red-500/[0.06] hover:bg-red-500/10"
                : "text-emerald-400 hover:text-emerald-300 bg-emerald-500/[0.06] hover:bg-emerald-500/10"
            }`}
          >
            {cottage.isActive ? <ToggleLeft size={12} /> : <ToggleRight size={12} />}
            {cottage.isActive ? "Deactivate" : "Activate"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CottagesPage() {
  const [cottages, setCottages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchCottages = () => {
    setLoading(true);
    // Fetch all (including inactive) — we use a special admin query
    fetch("/api/cottages?all=true")
      .then((r) => r.json())
      .then((d) => {
        setCottages(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchCottages();
  }, []);

  const handleToggle = async (id, isActive) => {
    const res = await fetch(`/api/cottages/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !isActive }),
    });
    if (res.ok) fetchCottages();
  };

  const filtered = cottages.filter((c) =>
    c.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-white text-2xl font-bold">Cottages</h1>
          <p className="text-white/40 text-sm mt-1">{cottages.length} total cottages</p>
        </div>
        <Link
          href="/dashboard/cottages/new"
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <Plus size={16} /> Add Cottage
        </Link>
      </div>

      {/* Search */}
      <div className="relative w-full sm:max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search cottages..."
          className="w-full bg-[#1a1a20] border border-white/[0.06] text-white text-sm placeholder:text-white/30 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-amber-500/50"
        />
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-64 bg-white/[0.04] rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-white/30 text-sm">
          {search ? "No cottages match your search." : "No cottages yet."}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((cottage) => (
            <CottageCard key={cottage._id} cottage={cottage} onToggle={handleToggle} />
          ))}
        </div>
      )}
    </div>
  );
}
