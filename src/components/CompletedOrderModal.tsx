import { Check, Building } from 'lucide-react';

interface CompletedOrderModalProps {
  completedOrder: { id: string; msg: string } | null;
  onClose: () => void;
  vendorName: string;
}

export default function CompletedOrderModal({
  completedOrder,
  onClose,
  vendorName,
}: CompletedOrderModalProps) {
  if (!completedOrder) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#121E19]/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full text-center space-y-6 shadow-2xl border border-stone-200">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
          <Check size={36} />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-600 font-bold block">Conexión Firebase Exitosa</span>
          <h3 className="text-xl md:text-2xl font-black text-slate-800 leading-tight">
            ¡Pedido Registrado con Éxito en Cloud Firestore!
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            ID del Registro: <strong className="text-slate-800 font-semibold">#{completedOrder.id.toUpperCase()}</strong>
          </p>
        </div>

        <div className="p-4 bg-[#FAF9F5] rounded-2xl border text-left text-xs space-y-2 text-slate-600 leading-normal">
          <h5 className="font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5 text-[11px]">
            <Building size={14} className="text-amber-600" /> Pasos Finales de Abono 50/50:
          </h5>
          <p>
            1. Haz clic abajo para redirigir a WhatsApp de la consultora <strong className="text-slate-800">{vendorName}</strong>.
          </p>
          <p>
            2. Se cargará un mensaje automatizado con el desglose de productos y el monto del 50%.
          </p>
          <p>
            3. Transfiere o deposita el monto para que sea ingresado formalmente en el sistema directo de Ésika, Cyzone y L'bel.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-3 pt-2">
          <button
            onClick={onClose}
            className="w-full md:w-1/3 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
          >
            Volver a la Tienda
          </button>
          <a 
            href={completedOrder.msg}
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            className="w-full md:w-2/3 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 shadow-md"
          >
            Abrir WhatsApp Enviar Detalle 💬
          </a>
        </div>
      </div>
    </div>
  );
}
