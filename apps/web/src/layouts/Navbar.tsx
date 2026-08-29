import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  ChevronDown,
  Compass,
  LogIn,
  LogOut,
  Menu,
  Plane,
  ReceiptText,
  User,
  X,
} from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  /*
   * CHANGE THIS LATER WHEN CONNECTED
   * TO YOUR REAL AUTHENTICATION CONTEXT.
   */

  const storedUser = localStorage.getItem("travyy_user");

  const user = storedUser
    ? JSON.parse(storedUser)
    : null;

  const userName =
    user?.name ||
    user?.fullName ||
    user?.email?.split("@")[0] ||
    "Traveller";

  const userEmail =
    user?.email ||
    "traveller@travyy.ai";

  /*
   * Close profile dropdown when clicking outside.
   */

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  function handleLogout() {
    /*
     * Remove authentication data.
     */

    localStorage.removeItem("travyy_user");
    localStorage.removeItem("travyy_preferences");

    /*
     * Close dropdown.
     */

    setProfileOpen(false);

    /*
     * Redirect to login.
     */

    navigate("/login");
  }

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
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      label: "Split Expenses",
      path: "/split",
    },
  ];

  function isActive(path: string) {
    if (path === "/") {
      return location.pathname === "/";
    }

    return location.pathname.startsWith(path);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#07111f]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* =========================
            LOGO
        ========================= */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/20">
            <Plane
              size={21}
              className="text-slate-950"
            />
          </div>

          <div>
            <div className="text-xl font-bold tracking-tight text-white">
              Travyy
            </div>

            <div className="text-[9px] font-semibold uppercase tracking-[0.28em] text-slate-500">
              AI Travel Companion
            </div>
          </div>
        </Link>

        {/* =========================
            DESKTOP NAVIGATION
        ========================= */}

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                isActive(item.path)
                  ? "bg-cyan-400/10 text-cyan-300"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* =========================
            RIGHT SIDE
        ========================= */}

        <div className="flex items-center gap-3">
          {/* PLAN TRIP */}

          <button
            onClick={() => navigate("/chat")}
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] md:flex"
          >
            <Compass size={17} />

            Plan a Trip
          </button>

          {/* =========================
              PROFILE
          ========================= */}

          {user ? (
            <div
              className="relative"
              ref={dropdownRef}
            >
              <button
                type="button"
                onClick={() =>
                  setProfileOpen((previous) => !previous)
                }
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-2 transition hover:border-cyan-400/40 hover:bg-white/[0.07]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-blue-500/30 text-sm font-bold text-cyan-300">
                  {userName
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <ChevronDown
                  size={16}
                  className={`hidden text-slate-400 transition duration-200 sm:block ${
                    profileOpen
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              {/* =====================
                  PROFILE DROPDOWN
              ===================== */}

              {profileOpen && (
                <div className="absolute right-0 top-[calc(100%+12px)] z-[100] w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1828] shadow-2xl shadow-black/40">
                  {/* USER INFORMATION */}

                  <div className="border-b border-white/10 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 font-bold text-slate-950">
                        {userName
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-semibold text-white">
                          {userName}
                        </p>

                        <p className="truncate text-xs text-slate-500">
                          {userEmail}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* MENU */}

                  <div className="p-2">
                    <button
                      onClick={() => {
                        navigate("/profile");
                        setProfileOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-slate-300 transition hover:bg-cyan-400/10 hover:text-cyan-300"
                    >
                      <User size={17} />

                      <span>My Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        navigate("/travel-dna");
                        setProfileOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-slate-300 transition hover:bg-cyan-400/10 hover:text-cyan-300"
                    >
                      <Compass size={17} />

                      <span>Edit Travel Preferences</span>
                    </button>

                    <button
                      onClick={() => {
                        navigate("/split");
                        setProfileOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-slate-300 transition hover:bg-cyan-400/10 hover:text-cyan-300"
                    >
                      <ReceiptText size={17} />

                      <span>Travel Expenses</span>
                    </button>

                    <div className="my-2 h-px bg-white/10" />

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-red-400 transition hover:bg-red-500/10"
                    >
                      <LogOut size={17} />

                      <span>Log out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="hidden items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-white sm:flex"
            >
              <LogIn size={17} />

              Login
            </button>
          )}

          {/* =========================
              MOBILE MENU
          ========================= */}

          <button
            type="button"
            onClick={() =>
              setMobileOpen((previous) => !previous)
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 md:hidden"
          >
            {mobileOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>
        </div>
      </div>

      {/* =========================
          MOBILE NAVIGATION
      ========================= */}

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#07111f] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() =>
                  setMobileOpen(false)
                }
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  isActive(item.path)
                    ? "bg-cyan-400/10 text-cyan-300"
                    : "text-slate-400"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <button
              onClick={() => {
                navigate("/chat");
                setMobileOpen(false);
              }}
              className="mt-2 rounded-xl bg-cyan-400 px-4 py-3 font-bold text-slate-950"
            >
              Plan a Trip
            </button>
          </div>
        </div>
      )}
    </header>
  );
}