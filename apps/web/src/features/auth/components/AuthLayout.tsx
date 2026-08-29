import type { ReactNode } from "react";
import { Compass } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  children: ReactNode;
};

export default function AuthLayout({
  children,
}: Props) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020817] text-white">
      {/* Background */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-100px] top-[-120px] h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute bottom-[-150px] right-[-100px] h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      {/* Logo */}

      <Link
        to="/"
        className="absolute left-6 top-6 z-10 flex items-center gap-3"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-600">
          <Compass
            size={22}
            className="text-[#020817]"
          />
        </div>

        <div>
          <h1 className="text-xl font-bold">
            Travyy
          </h1>

          <p className="text-[9px] tracking-[0.25em] text-slate-500">
            AI TRAVEL COMPANION
          </p>
        </div>
      </Link>

      {/* Content */}

      <div className="relative z-10 flex min-h-screen items-center justify-center px-5 py-24">
        {children}
      </div>
    </main>
  );
}