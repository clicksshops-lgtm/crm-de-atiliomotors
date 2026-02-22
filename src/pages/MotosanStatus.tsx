import React from 'react';
import { TwoWheelerIcon, GroupsIcon, CalendarIcon, InfoIcon, CheckIcon, CreditCardIcon, DownloadIcon, ArrowForwardIcon } from '../components/Icons';
import { cn, formatPriceARS } from '../lib/utils';

export default function MotosanStatus() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-2 border-b border-white/5">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-accent-orange font-medium text-xs uppercase tracking-widest">
            <GroupsIcon className="w-4 h-4" />
            Grupo Yamaha R3
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">Estado de Cuenta</h1>
          <p className="text-steel-grey text-sm max-w-xl mt-1">Visualiza tu progreso y administra tus pagos mensuales.</p>
        </div>
        <div className="bg-surface-dark/50 border border-white/5 rounded-lg p-3 px-5 flex items-center gap-4">
          <CalendarIcon className="w-6 h-6 text-accent-orange" />
          <div>
            <p className="text-[10px] text-steel-grey font-bold uppercase tracking-wider">Próximo Sorteo</p>
            <p className="text-sm font-semibold text-white">15 de Noviembre</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          {/* Progress */}
          <div className="bg-surface-dark border border-white/5 rounded-xl p-6 lg:p-8 shadow-sm relative overflow-hidden">
            <div className="flex flex-col gap-8 relative z-10">
              <div className="flex justify-between items-end border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Progreso del Plan</h3>
                  <p className="text-steel-grey text-sm">Has completado el <span className="text-accent-orange font-semibold">40%</span> del financiamiento.</p>
                </div>
                <div className="hidden sm:block text-right">
                  <span className="block text-3xl font-bold text-white tracking-tight">4<span className="text-steel-grey text-xl font-normal">/10</span></span>
                  <span className="text-[10px] text-steel-grey uppercase font-bold tracking-widest">Cuotas</span>
                </div>
              </div>
              
              <div className="relative py-2 px-2">
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 rounded-full -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-0 h-[2px] bg-accent-orange rounded-full -translate-y-1/2 transition-all duration-1000" style={{ width: '40%' }}></div>
                <div className="relative flex justify-between w-full">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex flex-col items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-surface-dark border border-accent-orange text-accent-orange flex items-center justify-center z-10">
                        <CheckIcon className="w-3 h-3" />
                      </div>
                    </div>
                  ))}
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 -mt-1 rounded-full bg-accent-orange text-white font-bold flex items-center justify-center z-10 shadow-lg shadow-accent-orange/20">4</div>
                  </div>
                  {[5, 6, 7, 8, 9, 10].map(i => (
                    <div key={i} className="flex flex-col items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-surface-darker border border-white/5 text-steel-grey text-[10px] flex items-center justify-center z-10">{i}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3 items-start text-xs text-steel-grey bg-surface-darker/50 p-3 rounded border border-white/5">
                <InfoIcon className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                <p className="leading-relaxed">Tu moto se entrega al finalizar el plan o si ganas el sorteo mensual. ¡Sigue participando!</p>
              </div>
            </div>
          </div>

          {/* History */}
          <div className="bg-surface-dark border border-white/5 rounded-xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-white/5 flex justify-between items-center bg-surface-darker/30">
              <h3 className="text-base font-semibold text-white">Historial de Pagos</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-darker border-b border-white/5">
                    <th className="py-3 px-5 text-[10px] font-bold uppercase tracking-widest text-steel-grey">Fecha</th>
                    <th className="py-3 px-5 text-[10px] font-bold uppercase tracking-widest text-steel-grey">Concepto</th>
                    <th className="py-3 px-5 text-[10px] font-bold uppercase tracking-widest text-steel-grey">Monto</th>
                    <th className="py-3 px-5 text-[10px] font-bold uppercase tracking-widest text-steel-grey text-right">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <PaymentRow date="15 Oct 2023" concept="Cuota #4" amount={14500} status="Procesando" />
                  <PaymentRow date="15 Sep 2023" concept="Cuota #3" amount={14500} status="Confirmado" />
                  <PaymentRow date="15 Ago 2023" concept="Cuota #2" amount={14500} status="Confirmado" />
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-dark border border-white/5 rounded-xl p-6 shadow-xl relative overflow-hidden group">
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <p className="text-[10px] font-bold text-steel-grey uppercase tracking-widest">Próximo Vencimiento</p>
                <h2 className="text-xl font-bold text-white mt-1">15 de Noviembre</h2>
              </div>
              <CalendarIcon className="w-6 h-6 text-accent-orange" />
            </div>
            <div className="flex flex-col gap-1 mb-8 relative z-10 border-l-2 border-accent-orange pl-4">
              <p className="text-xs text-steel-grey font-medium uppercase tracking-wide">Monto Cuota #5</p>
              <p className="text-3xl font-bold text-white tracking-tight">{formatPriceARS(14500)}</p>
            </div>
            <button className="w-full bg-accent-orange hover:bg-orange-600 text-white font-semibold text-base py-3 px-6 rounded-lg shadow-lg shadow-orange-900/20 transition-all flex justify-between items-center gap-2">
              <span className="flex items-center gap-2">
                <CreditCardIcon className="w-5 h-5" />
                Pagar Cuota
              </span>
              <ArrowForwardIcon className="w-4 h-4" />
            </button>
          </div>
          
          {/* Bingo Card Mock */}
          <div className="bg-surface-dark border border-white/5 rounded-xl p-6 shadow-sm">
            <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-4">Tu Cartón de Bingo</h3>
            <div className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: 15 }).map((_, i) => (
                <div key={i} className="aspect-square flex items-center justify-center bg-surface-darker border border-white/5 rounded text-steel-grey text-xs font-semibold">
                  {Math.floor(Math.random() * 90) + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentRow({ date, concept, amount, status }: any) {
  return (
    <tr className="hover:bg-surface-darker/40 transition-colors">
      <td className="py-3 px-5 text-sm text-steel-grey font-medium">{date}</td>
      <td className="py-3 px-5 text-sm font-medium text-white">{concept}</td>
      <td className="py-3 px-5 text-sm font-medium text-white">{formatPriceARS(amount)}</td>
      <td className="py-3 px-5 text-right">
        <span className={cn(
          "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wide",
          status === 'Confirmado' ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
        )}>
          {status}
        </span>
      </td>
    </tr>
  );
}
