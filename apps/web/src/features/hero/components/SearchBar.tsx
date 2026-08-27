import { Search, Sparkles } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="mt-10 w-full max-w-xl">

      <div className="flex items-center rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl">

        <div className="flex items-center gap-3 px-4 text-slate-400">
          <Search size={20} />
        </div>

        <input
          type="text"
          placeholder="Where do you want to go?"
          className="flex-1 bg-transparent py-3 text-white placeholder:text-slate-500 outline-none"
        />

        <button className="flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-400">
          <Sparkles size={18} />
          Plan Trip
        </button>

      </div>

    </div>
  );
}