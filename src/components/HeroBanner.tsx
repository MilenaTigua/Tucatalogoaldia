export default function HeroBanner() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="bg-linear-to-b from-[#FAF9F5] to-orange-50/20 py-8 px-4 border-b border-stone-200">
      <div className="max-w-6xl mx-auto">
        <div className="bg-linear-to-r from-stone-900 to-[#1F2E23] text-white rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl relative overflow-hidden">
          {/* Elegant Background Blobs */}
          <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial from-rose-500/10 via-transparent to-transparent pointer-events-none" />
          <div className="absolute left-1/4 top-0 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-4">
              <span className="bg-amber-400 text-slate-900 text-[10px] tracking-widest font-black uppercase rounded-full px-3 py-1 font-mono inline-block">
                CAMPAÑA ACTIVA 🇪🇨 MODELO DE PROTECCIÓN 50/50
              </span>
              
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold tracking-tight font-serif leading-tight">
                Tus Marcas Favoritas <br/>
                <span className="text-amber-300">Ésika, Cyzone y L'Bel</span>
              </h2>

              <p className="text-stone-300 text-sm md:text-base max-w-xl leading-relaxed">
                ¿Cómo funciona el pedido? Paga el <strong className="text-white">50% de abono</strong> inicial para confirmar su orden de importación mensual, y el <strong className="text-white">50% restante</strong> lo paga en efectivo o transferencia el día de la entrega.
              </p>

              {/* Steps block */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 pt-3 max-w-2xl">
                <div className="bg-white/10 rounded-xl p-3 border border-white/5 backdrop-blur-xs">
                  <span className="text-amber-300 font-black text-xl block">1. ABONO</span>
                  <p className="text-[11px] text-stone-300">50% Inicial por Transferencia o Depósito de Barrio.</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 border border-white/5 backdrop-blur-xs">
                  <span className="text-amber-300 font-black text-xl block">2. PEDIDO</span>
                  <p className="text-[11px] text-stone-300">Importamos tu producto oficial original.</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 border border-white/5 backdrop-blur-xs col-span-2 md:col-span-1">
                  <span className="text-amber-300 font-black text-xl block">3. ENTREGA</span>
                  <p className="text-[11px] text-stone-300">Entregamos y pagas el 50% restante.</p>
                </div>
              </div>
            </div>

            {/* Brands logos right graphics */}
            <div className="md:col-span-4 bg-white/5 rounded-2xl p-6 border border-white/10 text-center space-y-4 shadow-inner">
              <h4 className="text-xs uppercase tracking-widest font-bold text-amber-300">Garantía Directa</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-sm tracking-widest uppercase">ÉSIKA</span>
                  <span className="text-[10px] bg-red-600 px-2 py-0.5 rounded font-mono">Original</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-sm tracking-widest uppercase">CYZONE</span>
                  <span className="text-[10px] bg-pink-600 px-2 py-0.5 rounded font-mono">Original</span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span className="font-bold text-sm tracking-widest uppercase">L'BEL</span>
                  <span className="text-[10px] bg-stone-700 px-2 py-0.5 rounded font-mono">Premium</span>
                </div>
              </div>
              <div className="text-[11px] text-stone-300 bg-white/5 p-2 rounded border border-white/5 italic">
                Ecuador Catalogs {currentYear}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
