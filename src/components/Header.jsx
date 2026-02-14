import { Dumbbell, Trash2 } from "lucide-react";

export default function Header({ onReset }) {
  return (
    <header className="bg-neutral-900/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-10 px-6 py-4 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-500 transition-colors shadow-[0_0_15px_rgba(37,99,235,0.5)]">
          <Dumbbell size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            GymGPT
          </h1>
          <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-widest">
            Powered by Gemini Pro
          </p>
        </div>
      </div>

      <button
        onClick={onReset}
        className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all duration-300 border border-red-500/20 text-xs font-semibold uppercase tracking-wider"
      >
        <Trash2 size={16} />
        <span>Reset Block</span>
      </button>
    </header>
  );
}
