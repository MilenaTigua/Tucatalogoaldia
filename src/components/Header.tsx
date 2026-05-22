import { ShoppingCart } from 'lucide-react';

interface HeaderProps {
  currentBrand: 'esika' | 'cyzone' | 'lbel' | null;
  setCurrentBrand: (brand: 'esika' | 'cyzone' | 'lbel' | null) => void;
  setSelectedCategory: (category: string) => void;
  vendorName: string;
  onOpenCart: () => void;
  cartItemsCount: number;
}

export default function Header({
  currentBrand,
  setCurrentBrand,
  setSelectedCategory,
  vendorName,
  onOpenCart,
  cartItemsCount,
}: HeaderProps) {
  const handleBrandSelect = (brand: 'esika' | 'cyzone' | 'lbel' | null) => {
    setCurrentBrand(brand);
    setSelectedCategory('Todas');
  };

  return (
    <header className="sticky top-0 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-stone-200/65 z-40 transition-all">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-rose-500 flex items-center justify-center text-white font-serif uppercase text-lg shadow-sm">
            ✨
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold tracking-tight text-[#1C1A19]">
              Catálogo Fusión
            </h1>
            <p className="text-[10px] uppercase tracking-wider text-rose-600 font-semibold font-mono">
              Ésika • Cyzone • L'Bel
            </p>
          </div>
        </div>

        {/* Center Brand Nav Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={() => handleBrandSelect(null)}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all cursor-pointer ${
              currentBrand === null
                ? 'bg-[#121E19] text-white shadow-xs'
                : 'bg-stone-100 hover:bg-stone-200 text-slate-700'
            }`}
          >
            Todo el Catálogo
          </button>
          <button
            onClick={() => handleBrandSelect('esika')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all cursor-pointer ${
              currentBrand === 'esika'
                ? 'bg-[#bd1f2d] text-white shadow-xs'
                : 'bg-[#bd1f2d]/5 hover:bg-[#bd1f2d]/10 text-[#bd1f2d]'
            }`}
          >
            Ésika
          </button>
          <button
            onClick={() => handleBrandSelect('cyzone')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all cursor-pointer ${
              currentBrand === 'cyzone'
                ? 'bg-[#fa2a74] text-white shadow-xs'
                : 'bg-[#fa2a74]/5 hover:bg-[#fa2a74]/10 text-[#fa2a74]'
            }`}
          >
            Cyzone
          </button>
          <button
            onClick={() => handleBrandSelect('lbel')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all cursor-pointer ${
              currentBrand === 'lbel'
                ? 'bg-[#151515] text-white shadow-xs'
                : 'bg-[#151515]/5 hover:bg-[#151515]/10 text-stone-900'
            }`}
          >
            L'Bel
          </button>
        </div>

        {/* Right Utilities (Cart indicator and Custom Badge) */}
        <div className="flex items-center gap-3">
          <div className="bg-stone-100 border border-stone-200 rounded-lg px-2.5 py-1.5 hidden md:block text-right">
            <div className="text-[9px] uppercase text-stone-400 font-bold">Consultora</div>
            <div className="text-xs font-semibold text-stone-800">{vendorName}</div>
          </div>

          <button
            onClick={onOpenCart}
            className="relative p-2.5 bg-[#121E19] text-white rounded-full hover:bg-slate-800 transition-all cursor-pointer shadow-md flex items-center justify-center"
            id="shopping-cart-button"
          >
            <ShoppingCart size={19} />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white rounded-full text-[10px] font-bold w-5 h-5 flex items-center justify-center animate-bounce shadow-md">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
