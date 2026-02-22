import React, { useState } from 'react';
import { Ticket, Search, Shuffle, ChevronRight, ShoppingCart, Lock, ArrowRight, X } from 'lucide-react';
import { RAFFLES } from '../constants';
import { formatCurrency, cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function RaffleSelection() {
  const raffle = RAFFLES[0];
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([4, 7, 61]);
  
  const toggleNumber = (num: number) => {
    if (selectedNumbers.includes(num)) {
      setSelectedNumbers(selectedNumbers.filter(n => n !== num));
    } else {
      setSelectedNumbers([...selectedNumbers, num]);
    }
  };

  const soldNumbers = [1, 5, 10]; // Mock sold numbers

  return (
    <div className="space-y-8 pb-20">
      <section className="flex flex-col lg:flex-row gap-8 bg-surface-dark border border-white/5 p-6 lg:p-8 rounded-xl">
        <div className="w-full lg:w-1/2 aspect-video lg:aspect-[4/3] relative rounded-lg overflow-hidden group border border-white/5">
          <img 
            alt={raffle.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src={raffle.image}
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-accent-orange border border-accent-orange/30 font-bold px-3 py-1 rounded text-xs uppercase tracking-wide">
            Sorteo #2841
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex flex-col justify-center gap-6">
          <div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-2">
              {raffle.title}
            </h1>
            <p className="text-steel-grey text-lg font-light">
              {raffle.description}
            </p>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-white">{formatCurrency(raffle.pricePerTicket)}</span>
            <span className="text-steel-grey font-medium text-sm uppercase tracking-wider">por boleto</span>
          </div>
          <div className="p-6 bg-black/40 rounded-lg border border-white/5">
            <p className="text-[10px] font-bold text-steel-grey uppercase tracking-[0.2em] mb-4 text-center">Cierre de inscripciones</p>
            <div className="flex gap-4 justify-center font-mono">
              <CountdownItem value="02" label="Días" />
              <div className="text-2xl font-light text-zinc-700 mt-1">:</div>
              <CountdownItem value="14" label="Hrs" />
              <div className="text-2xl font-light text-zinc-700 mt-1">:</div>
              <CountdownItem value="22" label="Min" />
              <div className="text-2xl font-light text-zinc-700 mt-1">:</div>
              <CountdownItem value="45" label="Seg" highlight />
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="w-full lg:w-2/3 flex flex-col gap-6">
          <div className="bg-surface-dark border border-white/5 p-6 rounded-xl flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <h2 className="text-lg font-bold text-white">Selección de Números</h2>
              <div className="relative w-full md:w-auto">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="w-4 h-4 text-steel-grey" />
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-2 border border-white/5 rounded-lg leading-5 bg-black text-slate-300 placeholder-steel-grey focus:outline-none focus:ring-1 focus:ring-accent-orange focus:border-accent-orange sm:text-sm" 
                  placeholder="Buscar número..." 
                  type="text"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-black/30 rounded-lg border border-white/5">
              <span className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Shuffle className="w-4 h-4 text-accent-orange" />
                Azar:
              </span>
              <div className="flex gap-2">
                {[5, 10, 20].map(n => (
                  <button key={n} className="px-4 py-1.5 bg-transparent border border-zinc-700 hover:border-accent-orange hover:text-accent-orange text-steel-grey rounded text-xs font-medium transition-all">
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-surface-dark border border-white/5 p-6 rounded-xl">
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {Array.from({ length: 100 }, (_, i) => i + 1).map(num => {
                const isSold = soldNumbers.includes(num);
                const isSelected = selectedNumbers.includes(num);
                return (
                  <button 
                    key={num}
                    disabled={isSold}
                    onClick={() => toggleNumber(num)}
                    className={cn(
                      "aspect-square flex items-center justify-center rounded text-xs transition-all duration-200",
                      isSold 
                        ? "bg-zinc-900/50 text-zinc-700 cursor-not-allowed opacity-50" 
                        : isSelected
                          ? "bg-accent-orange text-black font-bold shadow-lg shadow-orange-500/20 ring-1 ring-accent-orange transform scale-105"
                          : "bg-zinc-800 border border-zinc-700 hover:border-accent-orange text-steel-grey hover:text-white font-medium"
                    )}
                  >
                    {num.toString().padStart(3, '0')}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/3 sticky top-24">
          <div className="bg-black rounded-xl shadow-2xl border border-white/5 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-white/5 flex justify-between items-center bg-black">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                Resumen
              </h3>
              <span className="text-xs text-steel-grey uppercase tracking-wider">{selectedNumbers.length} ítems</span>
            </div>
            <div className="p-5 flex-1 max-h-[300px] overflow-y-auto bg-black custom-scrollbar">
              <div className="flex flex-col gap-3">
                {selectedNumbers.map(num => (
                  <div key={num} className="flex justify-between items-center group py-2 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded bg-accent-orange text-black flex items-center justify-center text-[10px] font-bold">{num.toString().padStart(3, '0')}</div>
                      <span className="text-sm font-medium text-slate-300">Boleto #{num.toString().padStart(3, '0')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-white">{formatCurrency(raffle.pricePerTicket)}</span>
                      <button 
                        onClick={() => toggleNumber(num)}
                        className="text-zinc-600 hover:text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 bg-black border-t border-white/5 flex flex-col gap-4">
              <div className="flex justify-between items-end">
                <span className="text-steel-grey text-xs">Total a pagar</span>
                <span className="text-3xl font-bold text-accent-orange tracking-tight">{formatCurrency(selectedNumbers.length * raffle.pricePerTicket)}</span>
              </div>
              <Link 
                to="/checkout"
                className="w-full bg-accent-orange hover:bg-orange-600 text-white font-bold py-3.5 px-6 rounded-lg transition-all active:scale-[0.98] flex justify-center items-center gap-2 group shadow-[0_0_15px_rgba(255,102,0,0.3)]"
              >
                <span>Proceder al Pago</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex items-center justify-center gap-1.5 text-zinc-600 text-[10px]">
                <Lock className="w-3 h-3" />
                Transacción encriptada de extremo a extremo
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CountdownItem({ value, label, highlight }: { value: string; label: string; highlight?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <span className={cn("text-3xl font-light", highlight ? "text-accent-orange font-bold" : "text-white")}>{value}</span>
      <span className="text-[10px] text-zinc-600 uppercase mt-1">{label}</span>
    </div>
  );
}
