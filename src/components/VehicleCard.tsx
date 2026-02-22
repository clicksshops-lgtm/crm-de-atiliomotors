import React from 'react';
import { Link } from 'react-router-dom';
import { Gauge, Fuel, Settings } from 'lucide-react';
import { Vehicle } from '../types';
import { formatCurrency } from '../lib/utils';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <Link 
      to={`/vehiculos/${vehicle.id}`}
      className="min-w-[280px] md:min-w-[320px] bg-surface-dark rounded-xl overflow-hidden hover:border-accent-orange/30 transition-all duration-300 border border-white/5 flex flex-col group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          alt={`${vehicle.make} ${vehicle.model}`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" 
          src={vehicle.image}
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 bg-background-dark/80 backdrop-blur border border-white/10 text-white text-xs font-bold px-2 py-1 rounded">
          {vehicle.year}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg text-white leading-tight">{vehicle.make} {vehicle.model}</h3>
            <p className="text-sm text-steel-grey">{vehicle.version}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 my-4 text-sm text-steel-grey border-t border-white/5 pt-3">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-lg">speed</span>
            {vehicle.km.toLocaleString()} km
          </div>
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-lg">local_gas_station</span>
            {vehicle.fuel}
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xl font-black text-white">{formatCurrency(vehicle.price)}</span>
          <button className="px-4 py-2 bg-transparent border border-white/20 hover:border-accent-orange hover:text-accent-orange text-white text-sm font-bold rounded-lg transition-colors">
            Cotizar
          </button>
        </div>
      </div>
    </Link>
  );
}
