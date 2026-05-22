import { Database } from 'lucide-react';

interface ConsoleSeederProps {
  dbEmpty: boolean;
  seedingProgress: string | null;
  onSeed: () => void;
  seedLength: number;
}

export default function ConsoleSeeder({
  dbEmpty,
  seedingProgress,
  onSeed,
  seedLength,
}: ConsoleSeederProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-dashed border-rose-500/30 text-stone-800 space-y-3">
      <div className="flex items-center gap-2 pb-1 border-b border-dashed border-stone-200">
        <Database className="text-amber-600 animate-pulse" size={18} />
        <h4 className="text-xs uppercase tracking-wider font-extrabold text-stone-800">
          Consola del Catálogo
        </h4>
      </div>

      <p className="text-[11px] text-stone-500 leading-relaxed">
        ¿Tu base de datos Firebase está vacía? Carga productos de demostración de Ésika, Cyzone y L'bel directamente con un solo clic:
      </p>

      {seedingProgress && (
        <div className="p-2.5 bg-amber-50 text-[11px] text-amber-800 rounded-lg border border-amber-200 animate-pulse font-mono leading-none">
          ⚙️ {seedingProgress}
        </div>
      )}

      <button
        onClick={onSeed}
        disabled={seedingProgress !== null}
        className="w-full bg-[#121E19] text-white py-2 px-3 rounded-lg text-xs font-bold hover:bg-slate-800 transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-40"
      >
        🚀 Inicializar Firestore ({seedLength} ITEMS)
      </button>
      <div className="text-[9px] text-stone-400 text-center">
        Estado: <span className={dbEmpty ? "text-amber-600 font-bold" : "text-emerald-600 font-bold"}>{dbEmpty ? "Vacío" : "Con productos"}</span>
      </div>
    </div>
  );
}
