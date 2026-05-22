import { FormEvent } from 'react';
import { X, Smartphone } from 'lucide-react';

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  vendorName: string;
  setVendorName: (name: string) => void;
  vendorPhone: string;
  setVendorPhone: (phone: string) => void;
  onSave: (e: FormEvent) => void;
}

export default function ConfigModal({
  isOpen,
  onClose,
  vendorName,
  setVendorName,
  vendorPhone,
  setVendorPhone,
  onSave,
}: ConfigModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative border border-amber-800/10 animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
        >
          <X size={20} />
        </button>
        <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
          <Smartphone className="text-amber-600" size={18} /> Configure el Teléfono Asociado
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Ajusta el número de tu esposa y su nombre para que los mensajes de WhatsApp lleguen correctamente a su teléfono privado.
        </p>
        <form onSubmit={onSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Nombre de la Consultora/Esposa</label>
            <input 
              type="text" 
              value={vendorName}
              onChange={(e) => setVendorName(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-amber-500 text-sm focus:outline-hidden bg-white text-slate-800"
              placeholder="Ej. Sofía Alvear"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">WhatsApp de Recibo de Pedidos</label>
            <div className="flex gap-2">
              <span className="bg-slate-100 px-3 py-2 border border-slate-300 rounded text-slate-500 text-sm flex items-center">+593</span>
              <input 
                type="text" 
                value={vendorPhone.startsWith('593') ? vendorPhone.slice(3) : vendorPhone}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  setVendorPhone('593' + val);
                }}
                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-amber-500 text-sm focus:outline-hidden bg-white text-slate-800"
                placeholder="991234567"
                required
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Escribe los 9 dígitos sin el cero inicial (ej: 991234567).</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-sm cursor-pointer font-medium"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded font-medium text-sm cursor-pointer"
            >
              Guardar Perfil
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
