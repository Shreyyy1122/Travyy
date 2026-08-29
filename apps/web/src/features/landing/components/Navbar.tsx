import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Compass,
  Menu,
  X,
  Sparkles,
  Wallet,
  MapPinned,
  LayoutDashboard,
} from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#07111f]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* =====================================================
            LOGO
        ====================================================== */}

        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/20">
            <Compass className="h-6 w-6 text-[#07111f]" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Travyy
            </h1>

            <p className="text-[9px] font-semibold tracking-[0.28em] text-slate-500">
              AI TRAVEL COMPANION
            </p>
          </div>
        </Link>

        {/* =====================================================
            DESKTOP NAVIGATION
        ====================================================== */}

        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            to="/"
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              isActive("/")
                ? "bg-white/5 text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            Home
          </Link>

          <Link
            to="/destinations"
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              isActive("/destinations")
                ? "bg-white/5 text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <MapPinned size={16} />
            Destinations
          </Link>

          {/* SPLIT EXPENSES FEATURE */}

          <Link
            to="/split"
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              isActive("/split")
                ? "border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                : "border border-transparent text-slate-400 hover:border-cyan-400/20 hover:bg-cyan-400/5 hover:text-cyan-300"
            }`}
          >
            <Wallet size={16} />
            Split Expenses
          </Link>

          <Link
            to="/dashboard"
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              isActive("/dashboard")
                ? "bg-white/5 text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <LayoutDashboard size={16} />
            Dashboard
          </Link>
        </nav>

        {/* =====================================================
            RIGHT ACTION
        ====================================================== */}

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/chat"
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-5 py-3 text-sm font-bold text-[#06111d] shadow-lg shadow-cyan-500/20 transition duration-300 hover:scale-[1.03] hover:shadow-cyan-500/30"
          >
            <Sparkles
              size={18}
              className="transition-transform group-hover:rotate-12"
            />

            Plan a Trip
          </Link>
        </div>

        {/* =====================================================
            MOBILE MENU BUTTON
        ====================================================== */}

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* =====================================================
          MOBILE NAVIGATION
      ====================================================== */}

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#07111f] px-5 py-5 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className={`rounded-xl px-4 py-3 text-sm font-medium ${
                isActive("/")
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              Home
            </Link>

            <Link
              to="/destinations"
              onClick={closeMobileMenu}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                isActive("/destinations")
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <MapPinned size={18} />
              Destinations
            </Link>

            <Link
              to="/split"
              onClick={closeMobileMenu}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                isActive("/split")
                  ? "border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                  : "text-slate-400 hover:bg-cyan-400/5 hover:text-cyan-300"
              }`}
            >
              <Wallet size={18} />
              Split Expenses
            </Link>

            <Link
              to="/dashboard"
              onClick={closeMobileMenu}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                isActive("/dashboard")
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <div className="my-2 h-px bg-white/10" />

            <Link
              to="/chat"
              onClick={closeMobileMenu}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-5 py-4 font-bold text-[#06111d]"
            >
              <Sparkles size={18} />
              Plan a Trip
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}