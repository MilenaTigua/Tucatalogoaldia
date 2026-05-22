import { Check } from 'lucide-react';

interface BrandSelectorsProps {
  currentBrand: 'esika' | 'cyzone' | 'lbel' | null;
  setCurrentBrand: (brand: 'esika' | 'cyzone' | 'lbel' | null) => void;
  setSelectedCategory: (category: string) => void;
}

export default function BrandSelectors({
  currentBrand,
  setCurrentBrand,
  setSelectedCategory,
}: BrandSelectorsProps) {
  const handleBrandSelect = (brand: 'esika' | 'cyzone' | 'lbel' | null) => {
    setCurrentBrand(brand);
    setSelectedCategory('Todas');
  };

  return (
    <section className="py-6 px-4 max-w-7xl mx-auto">
      <h3 className="text-sm uppercase tracking-widest font-bold text-stone-400 text-center mb-5 flex items-center justify-center gap-2">
        <span>FILTRAR POR MARCAS DEL CATÁLOGO</span>
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* ÉSIKA */}
        <button
          onClick={() => handleBrandSelect('esika')}
          className={`text-left rounded-2xl overflow-hidden transition-all duration-300 group relative border shadow-sm aspect-[21/10] md:aspect-[16/10] cursor-pointer ${
            currentBrand === 'esika'
              ? 'ring-3 ring-[#bd1f2d] border-[#bd1f2d] scale-[1.02]'
              : 'hover:scale-[1.01] hover:shadow-md border-stone-200'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10" />
          <img 
            referrerPolicy="no-referrer"
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=600" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            alt="Ésika"
          />
          <div className="absolute bottom-4 left-4 right-4 z-20 text-white flex flex-col justify-end">
            <span className="text-rose-400 text-[10px] tracking-widest font-mono font-bold uppercase">Maquillaje & Fragancias</span>
            <h4 className="text-xl font-extrabold uppercase tracking-widest">ÉSIKA</h4>
            <p className="text-xs text-stone-200">Arrasa con tu fuerza y colores vibrantes.</p>
          </div>
          {currentBrand === 'esika' && (
            <span className="absolute top-4 right-4 z-20 bg-emerald-500 text-white p-1 rounded-full"><Check size={16} /></span>
          )}
        </button>

        {/* CYZONE */}
        <button
          onClick={() => handleBrandSelect('cyzone')}
          className={`text-left rounded-2xl overflow-hidden transition-all duration-300 group relative border shadow-sm aspect-[21/10] md:aspect-[16/10] cursor-pointer ${
            currentBrand === 'cyzone'
              ? 'ring-3 ring-[#fa2a74] border-[#fa2a74] scale-[1.02]'
              : 'hover:scale-[1.01] hover:shadow-md border-stone-200'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10" />
          <img 
            referrerPolicy="no-referrer"
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            alt="Cyzone"
          />
          <div className="absolute bottom-4 left-4 right-4 z-20 text-white flex flex-col justify-end">
            <span className="text-pink-400 text-[10px] tracking-widest font-mono font-bold uppercase">Moderno & Juvenil</span>
            <h4 className="text-xl font-extrabold uppercase tracking-widest">CYZONE</h4>
            <p className="text-xs text-stone-200">Crea tu propio estilo sin límites.</p>
          </div>
          {currentBrand === 'cyzone' && (
            <span className="absolute top-4 right-4 z-20 bg-emerald-500 text-white p-1 rounded-full"><Check size={16} /></span>
          )}
        </button>

        {/* L'BEL */}
        <button
          onClick={() => handleBrandSelect('lbel')}
          className={`text-left rounded-2xl overflow-hidden transition-all duration-300 group relative border shadow-sm aspect-[21/10] md:aspect-[16/10] cursor-pointer ${
            currentBrand === 'lbel'
              ? 'ring-3 ring-[#151515] border-stone-900 scale-[1.02]'
              : 'hover:scale-[1.01] hover:shadow-md border-stone-200'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10" />
          <img 
            referrerPolicy="no-referrer"
            src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            alt="L'Bel"
          />
          <div className="absolute bottom-4 left-4 right-4 z-20 text-white flex flex-col justify-end">
            <span className="text-amber-400 text-[10px] tracking-widest font-mono font-bold uppercase">Tratamientos Premium & Alta Perfumería</span>
            <h4 className="text-xl font-extrabold uppercase tracking-widest">L'BEL</h4>
            <p className="text-xs text-stone-200">Ciencia para la salud y belleza de tu piel.</p>
          </div>
          {currentBrand === 'lbel' && (
            <span className="absolute top-4 right-4 z-20 bg-emerald-500 text-white p-1 rounded-full"><Check size={16} /></span>
          )}
        </button>
      </div>
    </section>
  );
}
