import { Filter, CheckCircle2, ChevronRight, Info } from 'lucide-react';

interface CategoryListProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  categories: string[];
}

export default function CategoryList({
  selectedCategory,
  setSelectedCategory,
  categories,
}: CategoryListProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs relative">
      <h3 className="text-sm uppercase tracking-widest font-bold text-stone-800 mb-4 flex items-center gap-2 pb-2 border-b border-stone-100">
        <Filter size={16} className="text-rose-500" /> Categorías del Mes
      </h3>
      
      {/* Desktop categories vertical layout */}
      <div className="space-y-1.5">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all flex items-center justify-between cursor-pointer ${
                isActive 
                  ? 'bg-rose-500 text-white shadow-sm' 
                  : 'hover:bg-rose-50/50 text-stone-700'
              }`}
            >
              <span>{cat}</span>
              {isActive ? <CheckCircle2 size={13} /> : <ChevronRight size={13} className="opacity-40" />}
            </button>
          );
        })}
      </div>

      {/* Quick guide inside details block */}
      <div className="mt-6 bg-[#FAF9F5] rounded-xl p-3 border border-stone-200/60 flex gap-2">
        <Info className="text-stone-500 shrink-0 select-none" size={16} />
        <div>
          <h5 className="text-[11px] font-bold uppercase text-stone-700 mb-0.5">Envíos Directos</h5>
          <p className="text-[10px] text-stone-500 leading-normal">
            Los productos se importan bajo tu pedido. Tu abono del 50% garantiza el pedido a la marca.
          </p>
        </div>
      </div>
    </div>
  );
}
