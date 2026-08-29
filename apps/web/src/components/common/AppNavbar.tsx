import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Menu,
  X,
  Sparkles,
  Map,
  MessageCircle,
  LayoutDashboard,
  WalletCards,
  LogOut,
  LogIn,
  User,
  ChevronDown,
  Compass,
  Settings,
} from "lucide-react";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import useAuth from "@/features/auth/hooks/useAuth";

const navItems = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Destinations",
    path: "/destinations",
    icon: Map,
  },
  {
    label: "AI Planner",
    path: "/chat",
    icon: MessageCircle,
  },
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Split Expenses",
    path: "/split",
    icon: WalletCards,
  },
];

export default function AppNavbar() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [profileOpen, setProfileOpen] =
    useState(false);

  const profileRef =
    useRef<HTMLDivElement>(null);

  /* ==========================================
     CLOSE PROFILE DROPDOWN OUTSIDE CLICK
  ========================================== */

  useEffect(() => {
    function handleOutsideClick(
      event: MouseEvent
    ) {
      if (
        profileRef.current &&
        !profileRef.current.contains(
          event.target as Node
        )
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  /* ==========================================
     LOGOUT
  ========================================== */

  function handleLogout() {
    logout();

    setProfileOpen(false);

    setMobileOpen(false);

    navigate("/");
  }

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  const userName =
    user?.name ||
    user?.email?.split("@")[0] ||
    "Traveller";

  const userInitial =
    userName.charAt(0).toUpperCase();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020817]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">

          {/* ========================================
              LOGO
          ========================================= */}

          <Link
            to="/"
            className="flex items-center gap-3"
            onClick={() => {
              closeMobileMenu();
              setProfileOpen(false);
            }}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/20">
              <Sparkles
                size={21}
                className="text-[#020817]"
              />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-white">
                Travyy
              </h1>

              <p className="hidden text-[9px] font-medium tracking-[0.22em] text-slate-500 sm:block">
                AI TRAVEL COMPANION
              </p>
            </div>
          </Link>

          {/* ========================================
              DESKTOP NAVIGATION
          ========================================= */}

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() =>
                    setProfileOpen(false)
                  }
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-cyan-500/10 text-cyan-300"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  {Icon && (
                    <Icon size={16} />
                  )}

                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* ========================================
              DESKTOP USER AREA
          ========================================= */}

          <div className="hidden items-center gap-3 lg:flex">

            {/* PLAN TRIP BUTTON */}

            <button
              onClick={() => {
                setProfileOpen(false);
                navigate("/chat");
              }}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-4 py-2.5 text-sm font-bold text-[#020817] shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02]"
            >
              <Compass size={17} />

              Plan Trip
            </button>

            {/* ====================================
                USER PROFILE
            ==================================== */}

            {user ? (
              <div
                ref={profileRef}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() =>
                    setProfileOpen(
                      (previous) =>
                        !previous
                    )
                  }
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 transition hover:border-cyan-400/40 hover:bg-white/[0.07]"
                >
                  {/* Avatar */}

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 text-sm font-black text-[#020817]">
                    {userInitial}
                  </div>

                  {/* User Name */}

                  <div className="max-w-[120px] text-left">
                    <p className="truncate text-sm font-semibold text-white">
                      {userName}
                    </p>

                    <p className="text-xs text-slate-500">
                      Traveller
                    </p>
                  </div>

                  <ChevronDown
                    size={16}
                    className={`text-slate-400 transition-transform duration-200 ${
                      profileOpen
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </button>

                {/* ====================================
                    PROFILE DROPDOWN
                ==================================== */}

                {profileOpen && (
                  <div className="absolute right-0 top-[calc(100%+12px)] z-[100] w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1424] shadow-2xl shadow-black/50">

                    {/* USER HEADER */}

                    <div className="border-b border-white/10 p-4">
                      <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-lg font-black text-[#020817]">
                          {userInitial}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">
                            {userName}
                          </p>

                          <p className="truncate text-xs text-slate-500">
                            {user.email}
                          </p>
                        </div>

                      </div>
                    </div>

                    {/* MENU ITEMS */}

                    <div className="p-2">

                      {/* PROFILE */}

                      <button
                        onClick={() => {
                          navigate("/profile");
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-300">
                          <User size={16} />
                        </div>

                        <div>
                          <p>
                            My Profile
                          </p>

                          <p className="text-xs font-normal text-slate-500">
                            View your account
                          </p>
                        </div>
                      </button>

                      {/* TRAVEL PREFERENCES */}

                      <button
                        onClick={() => {
                          navigate("/travel-dna");
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-300">
                          <Settings size={16} />
                        </div>

                        <div>
                          <p>
                            Travel Preferences
                          </p>

                          <p className="text-xs font-normal text-slate-500">
                            Edit your Travel DNA
                          </p>
                        </div>
                      </button>

                      {/* EXPENSES */}

                      <button
                        onClick={() => {
                          navigate("/split");
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-300">
                          <WalletCards
                            size={16}
                          />
                        </div>

                        <div>
                          <p>
                            Travel Expenses
                          </p>

                          <p className="text-xs font-normal text-slate-500">
                            Manage group expenses
                          </p>
                        </div>
                      </button>

                      {/* DIVIDER */}

                      <div className="my-2 h-px bg-white/10" />

                      {/* LOGOUT */}

                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10">
                          <LogOut size={16} />
                        </div>

                        <span>
                          Log out
                        </span>
                      </button>

                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() =>
                  navigate("/login")
                }
                className="flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-[#020817]"
              >
                <LogIn size={17} />

                Login
              </button>
            )}
          </div>

          {/* ========================================
              MOBILE MENU BUTTON
          ========================================= */}

          <button
            onClick={() =>
              setMobileOpen(!mobileOpen)
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>

        </div>
      </header>

      {/* ==========================================
          MOBILE MENU
      ========================================== */}

      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 z-40 border-b border-white/10 bg-[#020817]/98 px-5 py-5 backdrop-blur-xl lg:hidden">

          <nav className="mx-auto flex max-w-7xl flex-col gap-2">

            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-4 text-sm font-medium transition ${
                      isActive
                        ? "bg-cyan-500/10 text-cyan-300"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  {Icon && (
                    <Icon size={19} />
                  )}

                  {item.label}
                </NavLink>
              );
            })}

            <div className="my-2 h-px bg-white/10" />

            {/* MOBILE USER */}

            {user ? (
              <>
                <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-4 py-4">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 font-bold text-[#020817]">
                    {userInitial}
                  </div>

                  <div>
                    <p className="font-semibold text-white">
                      {userName}
                    </p>

                    <p className="text-xs text-slate-500">
                      {user.email}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => {
                    navigate("/profile");
                    closeMobileMenu();
                  }}
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-slate-300"
                >
                  <User size={18} />

                  My Profile
                </button>

                <button
                  onClick={() => {
                    navigate("/travel-dna");
                    closeMobileMenu();
                  }}
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-slate-300"
                >
                  <Settings size={18} />

                  Travel Preferences
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3.5 font-medium text-red-300 transition hover:bg-red-500/20"
                >
                  <LogOut size={18} />

                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  closeMobileMenu();

                  navigate("/login");
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-4 py-3.5 font-bold text-[#020817]"
              >
                <LogIn size={18} />

                Login / Sign Up
              </button>
            )}

          </nav>
        </div>
      )}
    </>
  );
}