import { ShoppingBag, ShoppingCart, X, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Product } from '../firebase';

export interface CartItem {
  product: Product;
  cantidad: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (codigo: string, delta: number) => void;
  onRemoveFromCart: (codigo: string) => void;
  onCheckoutStart: () => void;
  total: number;
  abono50: number;
  saldo50: number;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  onCheckoutStart,
  total,
  abono50,
  saldo50,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.cantidad, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-fade-in" 
      />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-[#FAF9F5]">
            <h3 className="text-base font-bold uppercase tracking-wider text-stone-800 flex items-center gap-2">
              <ShoppingBag className="text-rose-500" /> Bolsa de Compra
            </h3>
            <button 
              onClick={onClose}
              className="text-stone-400 hover:text-stone-600 transition-all cursor-pointer p-1"
            >
              <X size={22} />
            </button>
          </div>

          {/* Items List */}
          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            {cart.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <div className="w-16 h-16 bg-stone-50 text-stone-400 rounded-full flex items-center justify-center mx-auto">
                  <ShoppingCart size={24} />
                </div>
                <p className="text-stone-500 text-sm">Tu bolsa de compra está vacía.</p>
                <button 
                  onClick={onClose}
                  className="text-xs bg-[#121E19] text-white px-4 py-2 rounded-lg font-bold cursor-pointer"
                >
                  Buscador de Productos
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.product.codigo_catalogo}
                  className="flex items-center gap-3 p-3 bg-[#FAF9F5] rounded-xl border border-stone-200/40 relative group"
                >
                  <img 
                    referrerPolicy="no-referrer"
                    src={item.product.imagen_url} 
                    className="w-14 h-14 object-cover rounded-lg bg-stone-200"
                    alt={item.product.nombre}
                  />
                  
                  <div className="flex-1 space-y-0.5">
                    <span className={`text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-xs inline-block text-white ${
                      item.product.marca === 'esika' ? 'bg-[#bd1f2d]' :
                      item.product.marca === 'cyzone' ? 'bg-[#fa2a74]' : 'bg-[#151515]'
                    }`}>
                      {item.product.marca.toUpperCase()}
                    </span>
                    
                    <h5 className="font-bold text-stone-800 text-xs line-clamp-1 leading-snug">
                      {item.product.nombre}
                    </h5>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-rose-600 text-xs font-black">
                        ${(item.product.precio_oferta * item.cantidad).toFixed(2)}
                      </span>
                      <span className="text-[10px] text-stone-400 font-mono">Cód: {item.product.codigo_catalogo}</span>
                    </div>

                    {/* Quantity managers */}
                    <div className="flex items-center gap-2 pt-2">
                      <div className="flex items-center bg-white border border-stone-200 rounded-lg">
                        <button 
                          onClick={() => onUpdateQuantity(item.product.codigo_catalogo, -1)}
                          className="px-2 py-1 text-stone-500 hover:text-stone-800 cursor-pointer"
                          aria-label="Disminuir cantidad"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-stone-800">{item.cantidad}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.product.codigo_catalogo, 1)}
                          className="px-2 py-1 text-stone-500 hover:text-stone-800 cursor-pointer"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus size={11} />
                        </button>
                      </div>

                      <button 
                        onClick={() => onRemoveFromCart(item.product.codigo_catalogo)}
                        className="text-stone-400 hover:text-rose-500 p-1 cursor-pointer ml-auto"
                        title="Quitar producto"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pricing breakdown and checkout trigger */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#FAF9F5] border-t border-stone-200/80 space-y-4">
              
              {/* Detailed payments summary according to rule */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal Catálogo:</span>
                  <strong className="font-semibold text-stone-800">${total.toFixed(2)}</strong>
                </div>

                {/* Ecuador specific 50/50 split display */}
                <div className="bg-white rounded-xl p-3 border border-stone-200 shadow-3xs space-y-1.5">
                  <div className="flex justify-between text-rose-600 font-bold">
                    <span>🔐 Abono Requerido Hoy (50%):</span>
                    <span>${abono50.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600 font-medium">
                    <span>🤝 Saldo contra entrega (50%):</span>
                    <span>${saldo50.toFixed(2)}</span>
                  </div>
                </div>
                
                <p className="text-[10px] text-stone-400 leading-normal italic text-center">
                  El pedido se envía inmediatamente por WhatsApp a la consultora para coordinar tu abono bancario.
                </p>
              </div>

              <button
                onClick={onCheckoutStart}
                className="w-full bg-[#121E19] text-white py-3.5 px-4 rounded-xl font-bold hover:bg-slate-800 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md text-sm"
              >
                <span>Finalizar Pedido ({totalItems})</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
