import { Plus, Sparkles } from 'lucide-react';
import { Product } from '../firebase';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-stone-200/60 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group animate-fade-in">
      {/* Image relative box */}
      <div className="relative aspect-square w-full bg-stone-100 overflow-hidden">
        <img 
          referrerPolicy="no-referrer"
          src={product.imagen_url} 
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          alt={product.nombre}
        />
        
        {/* Brand Tag absolute position */}
        <span className={`absolute top-3 left-3 text-[10px] tracking-wider uppercase font-extrabold px-2.5 py-1 rounded-md shadow-xs text-white ${
          product.marca === 'esika' ? 'bg-[#bd1f2d]' :
          product.marca === 'cyzone' ? 'bg-[#fa2a74]' : 'bg-[#151515]'
        }`}>
          {product.marca.toUpperCase()}
        </span>

        {product.destacado && (
          <span className="absolute top-3 right-3 bg-amber-400 text-slate-900 text-[9px] uppercase font-black px-2 py-1 rounded-md shadow-xs flex items-center gap-1">
            <Sparkles size={11} /> Destacado
          </span>
        )}
      </div>

      {/* Description body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-stone-400 font-mono text-[11px]">
            <span>Código: <strong className="text-stone-600 font-semibold">{product.codigo_catalogo}</strong></span>
            <span>{product.categoria}</span>
          </div>
          
          <h4 className="font-bold text-stone-800 text-sm leading-snug line-clamp-2">
            {product.nombre}
          </h4>

          <p className="text-stone-500 text-xs leading-normal line-clamp-3">
            {product.descripcion}
          </p>
        </div>

        {/* Price and Cart Buttons */}
        <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-stone-400 uppercase line-through">
              Reg. ${product.precio_normal.toFixed(2)}
            </span>
            <span className="text-base font-black text-rose-600">
              Oferta ${product.precio_oferta.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="bg-[#121E19] text-white hover:bg-slate-800 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus size={14} /> Carrito
          </button>
        </div>
      </div>
    </div>
  );
}
