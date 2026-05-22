import { AlertCircle } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '../firebase';

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  dbEmpty: boolean;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  currentBrand: 'esika' | 'cyzone' | 'lbel' | null;
  onAddToCart: (product: Product) => void;
  onSeed: () => void;
}

export default function ProductGrid({
  products,
  loading,
  dbEmpty,
  selectedCategory,
  setSelectedCategory,
  currentBrand,
  onAddToCart,
  onSeed,
}: ProductGridProps) {
  return (
    <section className="lg:col-span-9 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-stone-200">
        <div>
          <p className="text-xs font-mono text-stone-400 uppercase tracking-widest">
            Mostrando catálogos en Ecuador
          </p>
          <h3 className="text-xl font-bold tracking-tight text-stone-800">
            {currentBrand ? `Catálogo ${currentBrand.toUpperCase()}` : 'Todos los catálogos'} 
            <span className="text-stone-300 font-normal"> / </span>
            <span className="text-rose-500 font-serif font-semibold">{selectedCategory}</span>
          </h3>
        </div>
        
        <div className="text-xs text-stone-500">
          Se encontraron <strong className="text-stone-900 font-bold">{products.length}</strong> productos
        </div>
      </div>

      {/* Database empty warning */}
      {dbEmpty && !loading && (
        <div className="bg-amber-50 border border-amber-300/60 rounded-2xl p-8 text-center max-w-xl mx-auto space-y-4">
          <AlertCircle className="text-amber-600 mx-auto" size={44} />
          <h4 className="text-lg font-bold text-amber-900">¡Catálogo en blanco!</h4>
          <p className="text-xs text-amber-800 leading-relaxed">
            Parece que esta es la primera vez que inicia la aplicación y su base de datos de Cloud Firestore no tiene productos registrados aún. Utilice la consola a la izquierda para cargar los productos automáticamente o ejecute el script local.
          </p>
          <button
            onClick={onSeed}
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Cargar Catálogo Inicial Ahora
          </button>
        </div>
      )}

      {/* Loading spinner */}
      {loading && (
        <div className="py-24 text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-stone-800 mx-auto mb-3" />
          <p className="text-stone-400 text-xs uppercase tracking-wider font-mono">Conectando a Cloud Firestore...</p>
        </div>
      )}

      {/* Catalog grid */}
      {!loading && !dbEmpty && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((prod) => (
            <ProductCard 
              key={prod.codigo_catalogo}
              product={prod}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}

      {/* Fallback no products matches filters */}
      {!loading && !dbEmpty && products.length === 0 && (
        <div className="text-center py-20 bg-stone-50 border border-stone-200/60 rounded-2xl">
          <p className="text-stone-400 text-sm">No encontramos ningún producto en la categoría <strong className="text-stone-800">{selectedCategory}</strong> para esta marca.</p>
          <button 
            onClick={() => setSelectedCategory('Todas')}
            className="mt-3 text-xs bg-rose-50 text-rose-600 px-4 py-2 rounded-lg font-bold hover:bg-rose-100/50 cursor-pointer"
          >
            Ver todas las categorías
          </button>
        </div>
      )}
    </section>
  );
}
