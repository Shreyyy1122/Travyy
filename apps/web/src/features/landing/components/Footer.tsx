import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020817]">

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between lg:px-8">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400">
            <Compass size={20} className="text-slate-950" />
          </div>

          <div>
            <h3 className="font-bold text-white">
              Travyy
            </h3>

            <p className="text-xs text-slate-500">
              Your AI Travel Companion
            </p>
          </div>

        </div>

        <p className="text-sm text-slate-500">
          © 2026 Travyy. AI powered travel planning.
        </p>

      </div>

    </footer>
  );
}