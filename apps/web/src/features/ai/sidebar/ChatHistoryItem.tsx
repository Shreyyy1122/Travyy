type Props = {
  title: string;
  active?: boolean;
  onClick: () => void;
};

export default function ChatHistoryItem({
  title,
  active,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-xl p-4 text-left transition ${
        active
          ? "bg-cyan-500 text-white"
          : "bg-slate-900 text-slate-300 hover:bg-slate-800"
      }`}
    >
      <div className="truncate font-medium">
        {title}
      </div>
    </button>
  );
}