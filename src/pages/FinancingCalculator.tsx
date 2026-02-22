import React, { useState, useEffect } from 'react';
import { 
  Car, 
  Bike, 
  DollarSign, 
  Calendar, 
  Percent, 
  Wallet, 
  Info, 
  ArrowRight, 
  ShieldCheck, 
  MessageCircle, 
  Download
} from 'lucide-react';
import { FinanceChipIcon } from '../components/Icons';
import { cn, formatCurrency } from '../lib/utils';

export default function FinancingCalculator() {
  const [vehicleType, setVehicleType] = useState<'car' | 'moto'>('car');
  const [price, setPrice] = useState(12000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [term, setTerm] = useState(48);
  const [plan, setPlan] = useState<'traditional' | 'special'>('special');

  const downPaymentAmount = (price * downPaymentPercent) / 100;
  const principal = price - downPaymentAmount;
  const monthlyRate = plan === 'special' ? 0.0125 : 0.0189;
  
  // PMT formula: P * [r(1+r)^n] / [(1+r)^n - 1]
  const monthlyInstallment = principal > 0 
    ? Math.round((principal * (monthlyRate * Math.pow(1 + monthlyRate, term))) / (Math.pow(1 + monthlyRate, term) - 1))
    : 0;

  const totalToFinance = principal;
  const cae = (Math.pow(1 + monthlyRate, 12) - 1) * 100;

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        {/* Left Column: Inputs */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white mb-2">Calculadora de Cuotas</h1>
            <p className="text-steel-grey text-lg">Personaliza tu financiamiento y obtén una pre-aprobación en minutos.</p>
          </div>

          <div className="space-y-8">
            {/* Vehicle Selector */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-zinc-300">¿Qué quieres financiar?</label>
              <div className="flex gap-4">
                <VehicleTypeOption 
                  active={vehicleType === 'car'} 
                  onClick={() => setVehicleType('car')}
                  icon={Car}
                  label="Auto"
                />
                <VehicleTypeOption 
                  active={vehicleType === 'moto'} 
                  onClick={() => setVehicleType('moto')}
                  icon={Bike}
                  label="Moto"
                />
              </div>
            </div>

            {/* Plan Toggle */}
            <div className="bg-zinc-900 border border-white/5 p-1.5 rounded-lg flex w-fit">
              <button 
                onClick={() => setPlan('traditional')}
                className={cn(
                  "px-6 py-2.5 rounded text-sm font-medium transition-all",
                  plan === 'traditional' ? "bg-zinc-800 text-white shadow-sm border border-white/10" : "text-zinc-500 hover:text-white"
                )}
              >
                Plan Tradicional
              </button>
              <button 
                onClick={() => setPlan('special')}
                className={cn(
                  "px-6 py-2.5 rounded text-sm font-medium transition-all flex items-center gap-2",
                  plan === 'special' ? "bg-accent-orange text-black font-bold" : "text-zinc-500 hover:text-white"
                )}
              >
                {plan === 'special' && <ShieldCheck className="w-4 h-4" />}
                Plan Especial
              </button>
            </div>

            {/* Price Input */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-zinc-300">Valor del Vehículo</label>
              <div className="relative group">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <span className="text-zinc-500 text-xl font-medium">$</span>
                </div>
                <input 
                  className="block w-full rounded-xl border-0 bg-surface-dark py-4 pl-10 pr-4 text-xl font-semibold text-white focus:ring-2 focus:ring-inset focus:ring-accent-orange sm:text-2xl transition-colors" 
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                />
              </div>
            </div>

            {/* Down Payment Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="block text-sm font-medium text-zinc-300">Tu Pie / Inicial</label>
                <div className="text-right">
                  <span className="text-2xl font-bold text-white">{formatCurrency(downPaymentAmount)}</span>
                  <span className="ml-2 text-sm font-medium text-accent-orange bg-accent-orange/10 px-2 py-0.5 rounded">{downPaymentPercent}%</span>
                </div>
              </div>
              <input 
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-accent-orange" 
                max="80" min="10" step="5" type="range" 
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              />
              <div className="flex justify-between text-xs font-medium text-zinc-500 px-1">
                <span>10%</span>
                <span>80%</span>
              </div>
            </div>

            {/* Term Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="block text-sm font-medium text-zinc-300">Plazo en meses</label>
                <span className="text-2xl font-bold text-white">{term} <span className="text-lg font-medium text-zinc-500">Meses</span></span>
              </div>
              <input 
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-accent-orange" 
                max="72" min="12" step="12" type="range" 
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
              />
              <div className="flex justify-between text-xs font-medium text-zinc-500 px-1">
                {[12, 24, 36, 48, 60, 72].map(t => (
                  <span key={t} className={cn(term === t && "text-accent-orange font-bold")}>{t}</span>
                ))}
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-surface-dark border border-white/5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-accent-orange mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Seguro Incluido</h4>
                  <p className="text-xs text-zinc-500 mt-1">Cobertura amplia con deducible cero por el primer año.</p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-surface-dark border border-white/5 flex items-start gap-3">
                <Percent className="w-5 h-5 text-accent-orange mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Tasa Fija {(monthlyRate * 100).toFixed(2)}%</h4>
                  <p className="text-xs text-zinc-500 mt-1">Sin penalización por pagos anticipados a capital.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl bg-surface-dark border border-white/5 shadow-2xl p-6 md:p-8 flex flex-col justify-between h-auto min-h-[420px] overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-orange to-orange-400"></div>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-2">Cuota Mensual Estimada</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-5xl font-black text-accent-orange tracking-tight">{formatCurrency(monthlyInstallment)}</h2>
                  <span className="text-lg font-medium text-zinc-500">/ mes</span>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/5">
                <ResultItem icon={Percent} label="Tasa de Interés" value={`${(monthlyRate * 100).toFixed(2)}%`} subvalue="mensual" />
                <ResultItem icon={Wallet} label="Monto del Pie" value={formatCurrency(downPaymentAmount)} />
                <ResultItem icon={DollarSign} label="Total a Financiar" value={formatCurrency(totalToFinance)} highlight />
                <ResultItem icon={Info} label="CAE" value={`${cae.toFixed(1)}%`} isSmall />
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <button className="w-full h-14 bg-accent-orange hover:bg-orange-600 text-black font-bold rounded-xl text-lg shadow-lg shadow-accent-orange/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                Iniciar Solicitud
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full py-3 px-6 bg-transparent hover:bg-white/5 text-zinc-400 hover:text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Descargar cotización PDF
              </button>
              <p className="text-center text-xs text-zinc-600 leading-relaxed">
                * Los valores son referenciales y están sujetos a evaluación crediticia. La tasa puede variar según tu perfil.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="fixed top-20 left-0 w-64 h-64 bg-accent-orange/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </div>
  );
}

function VehicleTypeOption({ active, onClick, icon: Icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex h-24 flex-col items-center justify-center rounded-xl border-2 transition-all flex-1",
        active 
          ? "border-accent-orange bg-accent-orange/10 text-accent-orange" 
          : "border-transparent bg-zinc-900 text-zinc-500 hover:bg-zinc-800"
      )}
    >
      <Icon className="w-8 h-8 mb-2" />
      <span className="text-sm font-bold">{label}</span>
    </button>
  );
}

function ResultItem({ icon: Icon, label, value, subvalue, highlight, isSmall }: any) {
  return (
    <div className="flex justify-between items-center">
      <span className={cn("text-zinc-400 flex items-center gap-2", isSmall ? "text-sm" : "text-base")}>
        <Icon className="w-4 h-4" />
        {label}
      </span>
      <span className={cn(
        "font-semibold text-white",
        highlight ? "text-lg font-bold" : "text-base",
        isSmall && "text-sm font-medium text-zinc-500"
      )}>
        {value} {subvalue && <span className="text-xs font-normal text-zinc-500">{subvalue}</span>}
      </span>
    </div>
  );
}
