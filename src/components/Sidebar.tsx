"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { StatusCheckModal } from "@/components/StatusCheckModal";
import { MaterialIcon } from "@/components/portal/MaterialIcon";
import { Menu, X, Shield } from "lucide-react";

const mainLinks = [
  { href: "/applications", label: "Applications", icon: "description" },
];

const adminLinks = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/officers", label: "Officers", icon: "groups" },
];

function userInitials(name?: string) {
  if (!name) return "AU";
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Sidebar() {
  const pathname = usePathname();
  const { user, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);

  function navClass(active: boolean) {
    return active
      ? "flex items-center gap-3 rounded-r-lg border-l-[3px] border-[#003366] bg-blue-50/80 px-4 py-2.5 text-sm font-bold text-[#003366] transition-colors"
      : "group flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50";
  }

  const NavContent = () => (
    <>
      <div className="flex items-center gap-3 border-b border-slate-100 p-6">
        <div className="rounded-md bg-[#003366] p-2">
          <Shield className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold leading-tight text-[#003366]">EFDA Portal</h1>
          <p className="text-xs font-medium text-slate-400">Federal Oversight</p>
        </div>
      </div>

      <nav className="flex-1 space-y-6 px-4 py-6">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setStatusModalOpen(true);
              setMobileOpen(false);
            }}
            className="group flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            <MaterialIcon
              name="manage_search"
              className="text-[20px] text-slate-400 group-hover:text-slate-600"
            />
            Check Status
          </button>
          {mainLinks.map(({ href, label, icon }) => {
            const active =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={navClass(active)}
              >
                <MaterialIcon
                  name={icon}
                  className={`text-[20px] ${active ? "text-[#003366]" : "text-slate-400 group-hover:text-slate-600"}`}
                />
                {label}
              </Link>
            );
          })}
        </div>

        {isAdmin && (
          <div>
            <p className="mb-3 px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Admin
            </p>
            <div className="space-y-1">
              {adminLinks.map(({ href, label, icon }) => {
                const active = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={navClass(active)}
                  >
                    <MaterialIcon
                      name={icon}
                      className={`text-[20px] ${active ? "text-[#003366]" : "text-slate-400 group-hover:text-slate-600"}`}
                    />
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      <div className="mt-auto border-t border-slate-100 p-4">
        <div className="mb-4 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#003366] text-xs font-bold text-white ring-2 ring-[#003366] ring-offset-2">
            {userInitials(user?.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-slate-900">{user?.name}</p>
            <p className="text-[10px] font-semibold uppercase text-emerald-600">
              {user?.role === "admin" ? "Super Admin" : user?.role}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            window.location.href = "/login";
          }}
          className="flex w-full items-center gap-3 px-4 py-2 text-sm font-medium text-slate-500 transition-colors hover:text-red-600"
        >
          <MaterialIcon name="logout" className="text-[20px]" />
          Sign out
        </button>
      </div>
    </>
  );

  return (
    <>
      <StatusCheckModal
        open={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
      />

      <button
        type="button"
        className="fixed left-4 top-4 z-50 rounded-lg border border-slate-200 bg-white p-2 shadow-sm lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-gradient-to-b from-white to-[#F0FDF4] transition-transform lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <NavContent />
      </aside>
    </>
  );
}
