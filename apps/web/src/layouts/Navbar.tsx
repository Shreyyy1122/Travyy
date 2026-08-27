import { Link } from "react-router-dom";
import { Plane, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <div className="mx-auto mt-5 flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-8 py-4 backdrop-blur-xl">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500">
            <Plane className="text-white" size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-white">
              Travyy
            </h1>

            <p className="text-xs text-slate-400">
              AI Travel Planner
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 text-sm text-slate-300 lg:flex">
          <Link to="/" className="hover:text-cyan-400">
            Home
          </Link>

          <Link to="/chat" className="hover:text-cyan-400">
            AI Planner
          </Link>

          <a href="#" className="hover:text-cyan-400">
            Destinations
          </a>

          <a href="#" className="hover:text-cyan-400">
            Hotels
          </a>

          <a href="#" className="hover:text-cyan-400">
            About
          </a>
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <Link
            to="/chat"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-400"
          >
            Start Planning
          </Link>
        </div>

        {/* Mobile Menu */}
        <button className="text-white lg:hidden">
          <Menu size={26} />
        </button>

      </div>
    </header>
  );
}