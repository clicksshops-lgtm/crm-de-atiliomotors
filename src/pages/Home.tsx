import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Car, Bike, Truck, Map, Shield, Zap, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { VEHICLES } from '../constants';
import { VehicleCard } from '../components/VehicleCard';

export default function Home() {
  const categories = [
    { name: 'SUVs', icon: Car, path: '/vehiculos?type=suv' },
    { name: 'Sedanes', icon: Car, path: '/vehiculos?type=sedan' },
    { name: 'Deportivas', icon: Bike, path: '/vehiculos?type=moto' },
    { name: 'Scooters', icon: Bike, path: '/vehiculos?type=moto' },
    { name: 'Pickups', icon: Truck, path: '/vehiculos?type=pickup' },
    { name: 'Off-Road', icon: Map, path: '/vehiculos?type=offroad' },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="mt-6 relative rounded-2xl overflow-hidden min-h-[500px] flex items-center border border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Luxury dark grey sports car" 
            className="w-full h-full object-cover opacity-60" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRRhj4sIiC_IY4WAvQX_eYZxrODUaw4F2bbhWngyD45AN2yysGobIuenSt4bW0wlqgmniDyH2p9pwx_0KM2QTC0Erkv7jbMs9UkHJuw0jp7jQ8TLjLhegYqB5KgZYJRa0das2Na3feIEEpQtKV5laFojp9tRYRuy0mBSZ7nhzGUJvsMwXiAd4Z6cbI-L7hTK4_SKb9DLD_b_CgP81TgPNToQ2RppR5vj_tErt68BhFWNsJZXeXNPFI3BY4Csqby-8kcb-jPEuVnEGu"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/80 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full px-8 py-12 md:px-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-xl space-y-6"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-secondary/30 bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              Nuevos Ingresos 2024
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
              Encuentra tu próximo vehículo hoy
            </h1>
            <p className="text-lg text-steel-grey font-medium max-w-md leading-relaxed">
              La plataforma más completa para autos y motos. Financiamiento a tu medida y ofertas exclusivas.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/vehiculos" className="flex items-center justify-center px-8 py-3.5 bg-secondary hover:bg-orange-600 text-white font-bold rounded-lg transition-all border border-secondary min-w-[140px]">
                Ver Autos
              </Link>
              <Link to="/motosan" className="flex items-center justify-center px-8 py-3.5 bg-transparent border border-white/20 text-white font-bold rounded-lg hover:bg-white/5 transition-all min-w-[140px]">
                Motosan
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Motosan Banner */}
      <div className="relative rounded-xl border border-secondary/20 bg-surface-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent pointer-events-none"></div>
        <div className="p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="bg-surface-darker border border-secondary/20 p-3 rounded-full shrink-0">
              <Zap className="w-8 h-8 text-secondary" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-wide">Motosan</h3>
              <p className="text-steel-grey font-medium text-sm md:text-base">Tu sistema de autofinanciamiento inteligente. Sin bancos, sin intereses, directo a tu moto.</p>
            </div>
          </div>
          <Link to="/motosan" className="shrink-0 bg-transparent border border-secondary text-secondary hover:bg-secondary hover:text-white font-bold py-2 px-6 rounded-lg transition-all flex items-center gap-2">
            Conocer Más <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Search Filter */}
      <div className="relative z-20 mx-0 md:mx-16">
        <div className="bg-surface-dark rounded-xl border border-white/5 p-6 shadow-none">
          <div className="flex flex-col lg:flex-row gap-4 items-end">
            <div className="w-full lg:w-1/4 space-y-2">
              <label className="text-xs font-bold text-steel-grey uppercase tracking-wider">Tipo de Vehículo</label>
              <select className="w-full bg-surface-darker border border-white/10 rounded-lg py-3 px-4 text-white focus:ring-1 focus:ring-secondary focus:border-secondary appearance-none cursor-pointer font-medium transition-colors">
                <option>Todos</option>
                <option>Autos</option>
                <option>Motos</option>
                <option>Camionetas</option>
              </select>
            </div>
            <div className="w-full lg:w-1/4 space-y-2">
              <label className="text-xs font-bold text-steel-grey uppercase tracking-wider">Marca</label>
              <select className="w-full bg-surface-darker border border-white/10 rounded-lg py-3 px-4 text-white focus:ring-1 focus:ring-secondary focus:border-secondary appearance-none cursor-pointer font-medium transition-colors">
                <option>Todas las marcas</option>
                <option>Toyota</option>
                <option>Honda</option>
                <option>Ford</option>
                <option>BMW</option>
              </select>
            </div>
            <div className="w-full lg:w-1/4 space-y-2">
              <label className="text-xs font-bold text-steel-grey uppercase tracking-wider">Rango de Precio</label>
              <select className="w-full bg-surface-darker border border-white/10 rounded-lg py-3 px-4 text-white focus:ring-1 focus:ring-secondary focus:border-secondary appearance-none cursor-pointer font-medium transition-colors">
                <option>Cualquier precio</option>
                <option>$5,000 - $10,000</option>
                <option>$10,000 - $20,000</option>
                <option>$20,000+</option>
              </select>
            </div>
            <div className="w-full lg:w-1/4">
              <button className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 border border-secondary">
                <Search className="w-5 h-5" />
                Buscar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Categorías Destacadas</h2>
            <p className="text-steel-grey mt-1">Explora por tipo de vehículo</p>
          </div>
          <Link to="/vehiculos" className="text-secondary font-bold text-sm hover:text-white transition-colors flex items-center gap-1">
            Ver todas <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link 
              key={cat.name}
              to={cat.path} 
              className="group bg-surface-dark p-6 rounded-xl border border-white/5 hover:border-secondary/50 transition-all flex flex-col items-center justify-center gap-3 text-center"
            >
              <div className="p-3 bg-surface-darker rounded-full text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                <cat.icon className="w-8 h-8" />
              </div>
              <span className="font-bold text-white group-hover:text-secondary transition-colors">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Vehicles */}
      <section id="vehiculos">
        <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Destacados de la Semana</h2>
            <p className="text-steel-grey mt-1">Ofertas que no te puedes perder</p>
          </div>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x snap-mandatory">
          {VEHICLES.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      </section>
    </div>
  );
}
