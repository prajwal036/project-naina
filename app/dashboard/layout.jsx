"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  BedDouble,
  CalendarCheck,
  Image as ImageIcon,
  Users,
  ChevronRight,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { signOut } from "next-auth/react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/cottages", label: "Cottages", icon: BedDouble },
  { href: "/dashboard/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/dashboard/gallery", label: "Gallery", icon: ImageIcon },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on path change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (status === "unauthenticated" || (status === "authenticated" && !session?.user?.isAdmin)) {
      router.replace("/");
    }
  }, [status, session, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#0f0f12] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session?.user?.isAdmin) return null;

  // Reusable sidebar panel content
  const SidebarContent = ({ isMobile = false }) => (
    <>
      {/* Logo area */}
      <div className="p-6 border-b border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <span className="text-amber-400 text-sm font-bold">N</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-none">Naina&apos;s</p>
            <p className="text-white/40 text-xs mt-0.5">Admin Dashboard</p>
          </div>
        </div>
        {isMobile && (
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.05] transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? "bg-amber-500/15 text-amber-400"
                  : "text-white/50 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              <Icon size={16} className="shrink-0" />
              {label}
              {isActive && (
                <ChevronRight size={14} className="ml-auto text-amber-400/60" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User info + sign out */}
      <div className="p-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-3 mb-3">
          {session.user?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={session.user.image}
              alt="avatar"
              className="w-8 h-8 rounded-full ring-1 ring-white/10"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Users size={14} className="text-white/60" />
            </div>
          )}
          <div className="min-w-0">
            <p className="text-white text-xs font-medium truncate">
              {session.user?.name}
            </p>
            <p className="text-amber-400 text-[10px]">Admin</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            href="/"
            className="flex-1 flex items-center justify-center gap-1.5 text-white/40 hover:text-white text-xs py-1.5 rounded-md hover:bg-white/[0.05] transition-colors"
          >
            <Home size={12} />
            Site
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex-1 flex items-center justify-center gap-1.5 text-white/40 hover:text-red-400 text-xs py-1.5 rounded-md hover:bg-white/[0.05] transition-colors"
          >
            <LogOut size={12} />
            Sign out
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#0f0f12] flex flex-col md:flex-row font-sans">
      {/* Mobile Top Header */}
      <header className="sticky top-0 z-40 w-full h-16 bg-[#141418] border-b border-white/[0.06] flex items-center justify-between px-4 md:hidden shrink-0">
        <button
          onClick={() => setMobileOpen(true)}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.05] active:scale-95 transition-all"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <span className="text-amber-400 text-xs font-bold">N</span>
          </div>
          <span className="text-white font-semibold text-sm">Naina&apos;s Admin</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center">
          {session.user?.image ? (
            <img
              src={session.user.image}
              alt="avatar"
              className="w-7 h-7 rounded-full ring-1 ring-white/10"
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
              <Users size={12} className="text-white/60" />
            </div>
          )}
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setMobileOpen(false)}
        />
        {/* Drawer slide-in panel */}
        <aside
          className={`absolute inset-y-0 left-0 w-64 bg-[#141418] border-r border-white/[0.06] flex flex-col transition-transform duration-300 ease-out transform ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <SidebarContent isMobile={true} />
        </aside>
      </div>

      {/* Desktop Sidebar (Permanent) */}
      <aside className="hidden md:flex w-64 shrink-0 bg-[#141418] border-r border-white/[0.06] flex-col">
        <SidebarContent isMobile={false} />
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
