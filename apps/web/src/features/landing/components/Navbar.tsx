import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Compass,
  Sparkles,
  Menu,
  X,
  ArrowRight,
  Map,
  Bot,
} from "lucide-react";

const navItems = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Destinations",
    path: "/destinations",
  },
  {
    label: "AI Features",
    id: "features",
  },
  {
    label: "How It Works",
    id: "how-it-works",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToSection(id: string) {
    setMobileOpen(false);

    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }

    const element = document.getElementById(id);

    element?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handlePlanTrip() {
    setMobileOpen(false);
    navigate("/chat");
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-800/80 bg-[#020817]/90 shadow-2xl shadow-black/20 backdrop-blur-xl"
            : "border-b border-slate-800/50 bg-[#020817]"
        }`}
      >
        <div className="mx-auto flex h-[86px] max-w-7xl items-center justify-between px-6 lg:px-8">

          {/* =========================
              LOGO
          ========================= */}

          <Link
            to="/"
            className="group flex items-center gap-3"
          >
            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20 transition duration-300 group-hover:scale-105 group-hover:shadow-cyan-500/40">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />

              <Compass
                size={23}
                className="relative text-slate-950 transition duration-500 group-hover:rotate-45"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white">
                  Travyy
                </h1>

                <span className="hidden rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 text-[9px] font-bold tracking-wider text-cyan-300 sm:block">
                  AI
                </span>
              </div>

              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-500">
                Travel Companion
              </p>
            </div>
          </Link>

          {/* =========================
              DESKTOP NAVIGATION
          ========================= */}

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive =
                item.path &&
                location.pathname === item.path;

              if (item.path) {
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`relative rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {item.label}

                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
                    )}
                  </Link>
                );
              }

              return (
                <button
                  key={item.label}
                  onClick={() =>
                    item.id && scrollToSection(item.id)
                  }
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:text-white"
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* =========================
              DESKTOP ACTIONS
          ========================= */}

          <div className="hidden items-center gap-3 md:flex">

            <button
              onClick={() => navigate("/chat")}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
              title="Open Travyy AI"
            >
              <Bot size={18} />
            </button>

            <button
              onClick={handlePlanTrip}
              className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-5 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.03] hover:shadow-cyan-500/40"
            >
              <Sparkles
                size={18}
                className="transition duration-300 group-hover:rotate-12"
              />

              Plan a Trip

              <ArrowRight
                size={17}
                className="transition duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* =========================
              MOBILE MENU BUTTON
          ========================= */}

          <button
            onClick={() =>
              setMobileOpen((previous) => !previous)
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-white transition hover:border-cyan-400/50 md:hidden"
          >
            {mobileOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>
        </div>

        {/* =========================
            MOBILE MENU
        ========================= */}

        {mobileOpen && (
          <div className="border-t border-slate-800 bg-[#07111f]/98 px-6 py-6 backdrop-blur-xl md:hidden">
            <div className="mx-auto max-w-7xl space-y-2">

              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-slate-900 hover:text-white"
              >
                <Compass
                  size={18}
                  className="text-cyan-400"
                />

                Home
              </Link>

              <Link
                to="/destinations"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-slate-900 hover:text-white"
              >
                <Map
                  size={18}
                  className="text-cyan-400"
                />

                Destinations
              </Link>

              <button
                onClick={() =>
                  scrollToSection("features")
                }
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-slate-900 hover:text-white"
              >
                <Sparkles
                  size={18}
                  className="text-cyan-400"
                />

                AI Features
              </button>

              <button
                onClick={() =>
                  scrollToSection("how-it-works")
                }
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-slate-900 hover:text-white"
              >
                <RouteIcon />

                How It Works
              </button>

              <div className="mt-4 border-t border-slate-800 pt-5">
                <button
                  onClick={handlePlanTrip}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-5 py-4 font-semibold text-slate-950"
                >
                  <Sparkles size={18} />

                  Start Planning

                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

function RouteIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-cyan-400"
    >
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M14 7h7v7" />
    </svg>
  );
}