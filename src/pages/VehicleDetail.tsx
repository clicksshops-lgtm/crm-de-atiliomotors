import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Box, Settings, Fuel, Gauge, Share2, Calendar, MessageSquare, Phone, Lock, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { VEHICLES } from '../constants';
import { formatCurrency } from '../lib/utils';

export default function VehicleDetail() {
  const { id } = useParams();
  const vehicle = VEHICLES.find(v => v.id === id) || VEHICLES[0];
  const [term, setTerm] = useState(48);
  const [downPayment, setDownPayment] = useState(5000);

  const monthlyPayment = Math.round((vehicle.price - downPayment) / term * 1.15); // Mock calculation

  return (
    <div className="space-y-8 pb-20">
      <nav className="flex items-center gap-2 text-sm text-steel-grey mb-6">
        <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/vehiculos" className="hover:text-white transition-colors">Autos Usados</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-white font-medium">{vehicle.make} {vehicle.model} {vehicle.year}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 xl:col-span-8 space-y-10">
          <div className="space-y-4">
            <div className="relative w-full aspect-[16/10] bg-surface-light rounded-xl overflow-hidden group">
              <img 
                alt={vehicle.model} 
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" 
                src={vehicle.image}
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4">
                <button className="bg-surface-dark/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 shadow-lg hover:scale-105 transition-transform border border-surface-light">
                  <Box className="w-4 h-4 text-accent-orange" />
                  Vista 360°
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <button key={i} className="aspect-video rounded-lg overflow-hidden border border-transparent hover:border-steel-grey opacity-70 hover:opacity-100 transition-all">
                  <img alt="Thumbnail" className="w-full h-full object-cover" src={vehicle.image} referrerPolicy="no-referrer" />
                </button>
              ))}
              <button className="aspect-video rounded-lg overflow-hidden bg-surface-light flex items-center justify-center text-steel-grey hover:text-accent-orange transition-colors">
                <span className="text-xs font-medium">+12</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-accent-orange" />
              Especificaciones Técnicas
            </h3>
            <div className="bg-surface-dark rounded-xl p-6 shadow-sm border border-surface-light grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              <SpecItem label="Motor" value="2.0L 4-Cil Dynamic Force" />
              <SpecItem label="Tracción" value="FWD (Delantera)" />
              <SpecItem label="Kilometraje" value={`${vehicle.km.toLocaleString()} km`} />
              <SpecItem label="Transmisión" value={vehicle.transmission} />
              <SpecItem label="Color Exterior" value="Plata Celestial" />
              <SpecItem label="Combustible" value={vehicle.fuel} />
            </div>
          </div>

          <div className="prose prose-invert max-w-none text-steel-grey">
            <h3 className="text-xl font-bold text-white mb-4 not-prose">Descripción del Vehículo</h3>
            <p>
              Este {vehicle.make} {vehicle.model} {vehicle.year} cuenta con un robusto motor 2.0L Dynamic Force combinado con una suave transmisión {vehicle.transmission}, ofreciendo una eficiencia de combustible excepcional sin comprometer el rendimiento. Meticulosamente mantenido con solo {vehicle.km.toLocaleString()} km en el odómetro.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6 sticky top-24">
          <div className="bg-surface-dark rounded-xl p-6 shadow-sm border border-surface-light">
            <div className="mb-2 flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-surface-light text-accent-orange border border-accent-orange/20">Usado</span>
              <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-surface-light text-steel-grey">{vehicle.transmission}</span>
            </div>
            <h1 className="text-2xl font-bold text-white leading-tight mb-2">{vehicle.make} {vehicle.model} {vehicle.version} {vehicle.year}</h1>
            <p className="text-sm text-steel-grey mb-6">Stock #C-4921 • Ubicado en Sala Principal</p>
            <div className="flex items-end gap-2 mb-6 border-b border-surface-light pb-6">
              <span className="text-4xl font-bold text-accent-orange tracking-tight">{formatCurrency(vehicle.price)}</span>
              <span className="text-sm text-steel-grey mb-1.5">Precio de Contado</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link to="/checkout" className="col-span-2 bg-accent-orange hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-900/20">
                Solicitar con Motoplan
              </Link>
              <button className="bg-surface-light border border-surface-light hover:bg-surface-light/80 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Prueba de Manejo
              </button>
              <button className="bg-surface-light border border-surface-light hover:bg-surface-light/80 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-5 h-5" />
                Compartir
              </button>
            </div>
          </div>

          <div className="bg-surface-dark rounded-xl shadow-lg border border-surface-light overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-orange to-orange-400"></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-accent-orange" />
                  Calculadora de Cuotas
                </h3>
                <span className="text-xs text-green-400 bg-green-900/20 px-2 py-1 rounded-full font-medium flex items-center gap-1 border border-green-900/30">
                  <Lock className="w-3 h-3" /> Seguro
                </span>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-steel-grey">Plazo (meses)</label>
                    <span className="text-sm font-bold text-accent-orange">{term} Meses</span>
                  </div>
                  <input 
                    className="w-full h-2 bg-surface-light rounded-lg appearance-none cursor-pointer accent-accent-orange" 
                    max="60" min="12" step="12" type="range" 
                    value={term}
                    onChange={(e) => setTerm(parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-steel-grey mb-2 block">Cuota Inicial</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-steel-grey font-medium">$</span>
                    <input 
                      className="block w-full pl-8 pr-12 py-2.5 bg-surface-light border-transparent rounded-lg text-white focus:ring-accent-orange focus:border-accent-orange sm:text-sm font-medium" 
                      type="number" 
                      value={downPayment}
                      onChange={(e) => setDownPayment(parseInt(e.target.value))}
                    />
                  </div>
                </div>
                <div className="bg-surface-light/30 rounded-lg p-4 border border-surface-light">
                  <p className="text-sm text-steel-grey mb-1">Resultado de Cuota Estimada</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{formatCurrency(monthlyPayment)}</span>
                    <span className="text-sm font-medium text-steel-grey">/ mes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-surface-light pb-2">
      <span className="text-steel-grey text-sm">{label}</span>
      <span className="text-white font-medium text-sm">{value}</span>
    </div>
  );
}
