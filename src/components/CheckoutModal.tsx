import { FormEvent } from 'react';
import { X, User, Phone, MapPin, CreditCard } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
  total: number;
  abono50: number;
  clientName: string;
  setClientName: (name: string) => void;
  clientPhone: string;
  setClientPhone: (phone: string) => void;
  clientAddress: string;
  setClientAddress: (address: string) => void;
  clientCity: string;
  setClientCity: (city: string) => void;
  paymentMethod: 'transferencia' | 'deposito';
  setPaymentMethod: (method: 'transferencia' | 'deposito') => void;
  submitting: boolean;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  onSubmit,
  total,
  abono50,
  clientName,
  setClientName,
  clientPhone,
  setClientPhone,
  clientAddress,
  setClientAddress,
  clientCity,
  setClientCity,
  paymentMethod,
  setPaymentMethod,
  submitting,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden max-h-[90vh] flex flex-col justify-between border border-stone-200">
        
        {/* Header */}
        <div className="p-5 border-b border-stone-100 flex justify-between items-center bg-[#FAF9F5]">
          <div>
            <h4 className="text-base font-bold text-slate-800 uppercase tracking-wide">Formulario de Reserva</h4>
            <p className="text-[10px] text-slate-400 font-mono uppercase">🔐 Verificación de abono inicial 50/50</p>
          </div>
          <button 
            onClick={onClose}
            className="text-stone-400 hover:text-stone-600 cursor-pointer p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form client body */}
        <form onSubmit={onSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[60vh]">
          
          <div className="bg-[#FAF9F5] p-3 rounded-xl border border-stone-200/50 text-xs space-y-1.5 animate-fade-in">
            <span className="font-bold text-stone-700 block uppercase tracking-wider">Resumen de Cuenta:</span>
            <div className="flex justify-between text-stone-600">
              <span>Monto Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-amber-800 font-bold">
              <span>Abono del 50% Obligatorio hoy:</span>
              <span>${abono50.toFixed(2)}</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1 flex items-center gap-1">
              <User size={13} className="text-slate-400" /> Nombre Completo *
            </label>
            <input 
              type="text" 
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-rose-500 focus:outline-hidden"
              placeholder="Ej. Juan Pérez"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1 flex items-center gap-1">
              <Phone size={13} className="text-slate-400" /> Teléfono de Contacto (WhatsApp) *
            </label>
            <input 
              type="tel" 
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-rose-500 focus:outline-hidden"
              placeholder="Ej: 0991234567"
              required
            />
            <p className="text-[9px] text-slate-400 mt-0.5">Escribe el teléfono donde recibirás confirmación.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1 flex items-center gap-1">
                <MapPin size={13} className="text-slate-400" /> Ciudad de Ecuador *
              </label>
              <select
                value={clientCity}
                onChange={(e) => setClientCity(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-rose-500 focus:outline-hidden bg-white"
              >
                <option value="Quito">Quito</option>
                <option value="Guayaquil">Guayaquil</option>
                <option value="Cuenca">Cuenca</option>
                <option value="Manta">Manta</option>
                <option value="Portoviejo">Portoviejo</option>
                <option value="Santo Domingo">Santo Domingo</option>
                <option value="Ambato">Ambato</option>
                <option value="Loja">Loja</option>
                <option value="Machala">Machala</option>
                <option value="Ibarra">Ibarra</option>
                <option value="Otra">Otra Ciudad / Cantón</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Dirección / Referencia de Entrega *</label>
              <input 
                type="text" 
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-rose-500 focus:outline-hidden"
                placeholder="Calle, Barrio, n° Casa"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-2 flex items-center gap-1">
              <CreditCard size={13} className="text-slate-400" /> Método de Abono del 50% *
            </label>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className={`p-3 rounded-xl border flex items-center gap-2.5 cursor-pointer transition-all ${
                paymentMethod === 'transferencia' 
                  ? 'border-emerald-600 bg-emerald-50/50' 
                  : 'border-slate-200 hover:bg-slate-50'
              }`}>
                <input 
                  type="radio" 
                  name="payment_opt" 
                  checked={paymentMethod === 'transferencia'}
                  onChange={() => setPaymentMethod('transferencia')}
                  className="text-emerald-600 focus:ring-emerald-500"
                />
                <div className="leading-tight">
                  <strong className="text-xs text-slate-800 block">Transferencia Bancaria</strong>
                  <span className="text-[10px] text-slate-500">Pichincha, Guayaquil, Produbanco, etc.</span>
                </div>
              </label>

              <label className={`p-3 rounded-xl border flex items-center gap-2.5 cursor-pointer transition-all ${
                paymentMethod === 'deposito' 
                  ? 'border-emerald-600 bg-emerald-50/50' 
                  : 'border-slate-200 hover:bg-slate-50'
              }`}>
                <input 
                  type="radio" 
                  name="payment_opt" 
                  checked={paymentMethod === 'deposito'}
                  onChange={() => setPaymentMethod('deposito')}
                  className="text-emerald-600 focus:ring-emerald-500"
                />
                <div className="leading-tight">
                  <strong className="text-xs text-slate-800 block">Corresponsal del Barrio</strong>
                  <span className="text-[10px] text-slate-500">Mi Vecino, Banco del Barrio, etc.</span>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex gap-2">
            <button 
              type="button" 
              onClick={onClose}
              className="w-1/3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-bold cursor-pointer"
            >
              Regresar
            </button>
            <button 
              type="submit" 
              disabled={submitting}
              className="w-2/3 py-2.5 bg-[#121E19] hover:bg-slate-900 text-white rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Registrando en base de datos...' : 'Confirmar Pedido y Enviar a WhatsApp ➡️'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
