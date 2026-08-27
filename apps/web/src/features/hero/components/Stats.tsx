export default function Stats() {
  return (
    <div className="flex flex-wrap gap-x-10 gap-y-5 border-t border-white/10 pt-6">
      <Stat value="1M+" label="Trips planned" />

      <Stat value="500+" label="Destinations" />

      <Stat value="24/7" label="AI assistance" />
    </div>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div>
      <p className="text-xl font-bold text-white">{value}</p>

      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}