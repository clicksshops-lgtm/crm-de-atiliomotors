import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, Bike, CheckCircle, ArrowRight, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';
import { MOTOSAN_GROUPS } from '../constants';
import { formatPriceARS } from '../lib/utils';

export default function MotosanLanding() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="relative w-full">
        <div className="relative flex min-h-[500px] flex-col gap-6 overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat items-center justify-center p-8 md:p-16 shadow-2xl" style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.7) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhsjrRmdNXqYGRx_D2ZaMS6oNLvna37p2TaNkExsWnFZkGOHbNUqFXBGnkluGej1iG6d8oIwWEtG62wa7qrRhz9NZZszGL8Yn0m7IsHINuBUNibTwAFtn4HCQ9XrvsgGUTB0GrtaoCxCyX26Xi99si_oXU0RCJUCs1LzTcmDmnRJRbTHUytfIK9fjfIY3JZCtvegm-MGrEPq_446w2w0Ro7iPXbQTJcw1QkwOWHDhOnURNVe9yVL5HrTGpjuTMIL6ldOl4kU0RL55I')" }}>
          <div className="flex flex-col gap-4 text-center max-w-[800px] relative z-10">
            <span className="inline-block mx-auto px-4 py-1 rounded-full bg-accent-orange/20 text-accent-orange text-sm font-bold uppercase tracking-wider border border-accent-orange/30 backdrop-blur-sm">
              Comunidad Atilio Motors
            </span>
            <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
              Motosan: Tu moto en grupo
            </h1>
            <h2 className="text-gray-200 text-lg md:text-xl font-medium leading-normal max-w-[600px] mx-auto">
              La forma inteligente y comunitaria de tener tu 0km. Unite a un grupo de 10 personas y empezá a rodar.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center relative z-10 pt-4">
            <a href="#grupos" className="flex cursor-pointer items-center justify-center rounded-full h-12 px-8 bg-accent-orange hover:bg-orange-600 transition-colors text-white text-base font-bold shadow-lg shadow-orange-900/50">
              Ver grupos disponibles
            </a>
            <a href="#como-funciona" className="flex cursor-pointer items-center justify-center rounded-full h-12 px-8 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white text-base font-bold transition-colors">
              Cómo funciona
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="como-funciona" className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <h2 className="text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">
            10 personas, 10 meses, 10 motos
          </h2>
          <p className="text-steel-grey text-lg font-normal leading-normal max-w-[720px]">
            Un sistema simple y transparente donde todos ganan. Formamos grupos cerrados de 10 integrantes para adjudicar 1 moto por mes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={Users} 
            title="10 Integrantes" 
            desc="Grupos reducidos para asegurar tu moto. Sin sorteos infinitos ni esperas largas." 
          />
          <FeatureCard 
            icon={Calendar} 
            title="10 Cuotas Fijas" 
            desc="Sabés exactamente cuánto vas a pagar. Sin intereses bancarios ni letras chicas." 
          />
          <FeatureCard 
            icon={Bike} 
            title="10 Adjudicaciones" 
            desc="Una moto entregada cada mes, sin falta. Al final del ciclo, todos tienen su moto." 
          />
        </div>
      </section>

      {/* Groups */}
      <section id="grupos" className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-white text-3xl md:text-4xl font-black leading-tight">Grupos Disponibles</h2>
            <p className="text-steel-grey">Unite ahora antes de que se completen los cupos.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOTOSAN_GROUPS.map((group) => (
            <div key={group.id} className="group flex flex-col rounded-xl overflow-hidden bg-surface-dark border border-white/10 hover:border-accent-orange/50 transition-all duration-300 shadow-lg shadow-black/20">
              <div className="h-48 w-full bg-gray-800 relative">
                <img alt={group.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={group.image} referrerPolicy="no-referrer" />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10">
                  {group.brand}
                </div>
              </div>
              <div className="p-5 flex flex-col gap-4 flex-1">
                <div>
                  <h3 className="text-white text-xl font-bold">{group.name}</h3>
                  <p className="text-steel-grey text-sm mt-1">{group.specs}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-accent-orange">{group.members}/{group.maxMembers} Integrantes</span>
                    <span className="text-steel-grey">Faltan {group.maxMembers - group.members}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2.5">
                    <div className="bg-accent-orange h-2.5 rounded-full" style={{ width: `${(group.members/group.maxMembers)*100}%` }}></div>
                  </div>
                </div>
                <div className="mt-auto pt-4 border-t border-white/10 flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <span className="text-steel-grey text-sm">Cuota fija</span>
                    <span className="text-white text-lg font-bold">{formatPriceARS(group.monthlyFee)}</span>
                  </div>
                  <Link to="/checkout" className="w-full py-3 rounded-full bg-accent-orange text-white font-bold text-sm hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-900/30">
                    Iniciar pago y unirme
                    <CreditCard className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center text-center gap-4 rounded-xl border border-white/10 bg-surface-dark p-8 hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-center size-16 rounded-full bg-accent-orange/10 text-accent-orange mb-2">
        <Icon className="w-8 h-8" />
      </div>
      <div>
        <h3 className="text-white text-xl font-bold mb-2">{title}</h3>
        <p className="text-steel-grey text-sm">{desc}</p>
      </div>
    </div>
  );
}
