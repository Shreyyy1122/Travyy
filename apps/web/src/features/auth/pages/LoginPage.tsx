import { useState } from "react";

import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import useAuth from "../hooks/useAuth";

import useTravelProfile from "@/features/profile/hooks/useTravelProfile";

export default function LoginPage() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const { hasCompletedProfile } =
    useTravelProfile();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    event: React.FormEvent
  ) {
    event.preventDefault();

    setError("");

    setLoading(true);

    try {
      const result = await login(
        email,
        password
      );

      if (!result.success) {
        setError(
          result.message ||
            "Unable to login. Please try again."
        );

        return;
      }

      /*
       ========================================
       GET LOGGED IN USER
       ========================================
      */

      const storedUser =
        localStorage.getItem(
          "travyy_current_user"
        );

      if (!storedUser) {
        navigate("/travel-dna");

        return;
      }

      const currentUser =
        JSON.parse(storedUser);

      /*
       ========================================
       CHECK TRAVEL DNA
       ========================================
      */

      const completed =
        hasCompletedProfile(
          currentUser.id
        );

      /*
       ========================================
       REDIRECT
       ========================================
      */

      if (completed) {
        navigate("/chat");
      } else {
        navigate("/travel-dna");
      }
    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
          {/* ======================================
              HEADER
          ====================================== */}

          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
              <Sparkles size={23} />
            </div>

            <h2 className="text-3xl font-bold text-white">
              Welcome back
            </h2>

            <p className="mt-2 leading-6 text-slate-400">
              Continue your journey and let
              Travyy help you plan your next
              unforgettable trip.
            </p>
          </div>

          {/* ======================================
              ERROR
          ====================================== */}

          {error && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* ======================================
              FORM
          ====================================== */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* EMAIL */}

            <div>
              <label className="text-sm font-medium text-slate-300">
                Email address
              </label>

              <div className="relative mt-2">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) =>
                    setEmail(
                      event.target.value
                    )
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-[#020817] py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div>
              <label className="text-sm font-medium text-slate-300">
                Password
              </label>

              <div className="relative mt-2">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  required
                  value={password}
                  onChange={(event) =>
                    setPassword(
                      event.target.value
                    )
                  }
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-700 bg-[#020817] py-3.5 pl-11 pr-12 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 py-3.5 font-bold text-[#020817] shadow-lg shadow-cyan-500/20 transition hover:scale-[1.01] hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Logging in..."
                : "Continue to Travyy"}

              {!loading && (
                <ArrowRight size={18} />
              )}
            </button>
          </form>

          {/* ======================================
              SIGNUP
          ====================================== */}

          <div className="mt-7 border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-slate-400">
              New to Travyy?
            </p>

            <Link
              to="/signup"
              className="mt-2 inline-block text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
            >
              Create your account →
            </Link>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}