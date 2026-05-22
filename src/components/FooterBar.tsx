interface FooterBarProps {
  vendorName: string;
  vendorPhone: string;
}

export default function FooterBar({ vendorName, vendorPhone }: FooterBarProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-100 border-t border-stone-200 py-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-slate-800">
        <div className="space-y-3">
          <h4 className="font-bold font-serif text-stone-800">Catálogo Fusión Ecuador</h4>
          <p className="text-xs text-[#2D2B2A] leading-relaxed">
            Página web desarrollada expresamente para optimizar la toma de pedidos, cotizaciones y abonos del 50% de Ésika, Cyzone y L'Bel en el territorio nacional.
          </p>
        </div>
        
        <div className="space-y-3">
          <h5 className="text-xs uppercase font-bold tracking-widest text-[#2D2B2A] opacity-60">Información de Garantía</h5>
          <ul className="text-xs text-stone-600 space-y-1.5">
            <li>🛡️ Productos 100% Originales directos de fábrica</li>
            <li>⚡ Cobertura y Despacho en todo Ecuador</li>
            <li>🔐 Depósitos Corresponsales Mi Vecino / Banco del Barrio</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h5 className="text-xs uppercase font-bold tracking-widest text-[#2D2B2A] opacity-60">Contacto Directo</h5>
          <div className="p-3 bg-white border border-stone-200 rounded-xl space-y-1">
            <span className="text-[10px] text-stone-400 uppercase block font-bold leading-none">Consultora Asignada</span>
            <strong className="text-xs text-stone-800 block">{vendorName}</strong>
            <div className="flex items-center gap-1.5 pt-1 text-emerald-600 font-bold text-xs">
              📲 <span>+{vendorPhone}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-stone-200 pt-6 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-stone-400">
        <span>&copy; {currentYear} Solución Cloud para Consultoras de Ecuador. Todos los derechos reservados.</span>
        <span className="text-[10px] bg-slate-200 px-2.5 py-1 rounded-sm text-stone-500 font-bold select-none">PORTAL SEGURO</span>
      </div>
    </footer>
  );
}
