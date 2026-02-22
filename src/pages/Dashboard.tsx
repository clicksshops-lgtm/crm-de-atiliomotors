import React from 'react';
import { LayoutDashboard, User, Heart, Wallet, ShoppingBag, Ticket, Bell, Search, Settings, ChevronRight, ArrowRight, Car } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Dashboard() {
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)] -mx-4 sm:-mx-6 lg:-mx-8">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-surface-dark border-r border-white/5">
        <div className="p-8 flex items-center gap-4 mb-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-accent-orange border-2 border-surface-dark rounded-full"></div>
          </div>
          <div className="flex flex-col">
            <h3 className="font-medium text-sm text-white">Juan Pérez</h3>
            <p className="text-xs text-steel-grey">ID: 89201</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <SidebarLink icon={LayoutDashboard} label="Resumen" active />
          <SidebarLink icon={User} label="Mis Datos" />
          <SidebarLink icon={Heart} label="Favoritos" />
          <SidebarLink icon={Wallet} label="Financiamiento" />
          <SidebarLink icon={ShoppingBag} label="Compras" />
          <SidebarLink icon={Ticket} label="Sorteos" />
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 md:p-10 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-white/5 pb-6">
          <div>
            <h1 className="text-3xl font-light text-white tracking-tight mb-2">Hola, <span className="font-semibold">Juan</span></h1>
            <p className="text-steel-grey text-sm font-light">Bienvenido a tu panel de control.</p>
          </div>
          <div className="hidden md:flex gap-4">
            <button className="flex items-center gap-2 bg-surface-dark border border-white/5 text-white px-5 py-2 rounded-full text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300">
              <Settings className="w-4 h-4" />
              Configurar
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Mis Créditos" value="$45,200" status="Al día" icon={Wallet} />
          <StatCard label="Favoritos" value="4" subtext="+1 nuevo esta semana" icon={Heart} />
          <StatCard label="Mis Boletos" value="12" status="Activos" icon={Ticket} />
          <StatCard label="Puntos" value="850" progress={85} icon={ShoppingBag} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-light text-white uppercase tracking-widest">Actividad Reciente</h2>
                <Link to="#" className="text-xs text-accent-orange hover:text-white transition-colors">Ver todo</Link>
              </div>
              <div className="bg-surface-dark rounded-lg p-1 border border-white/5">
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-1/3 relative">
                    <div className="aspect-video sm:aspect-auto h-full bg-gray-900 overflow-hidden relative rounded-l-lg">
                      <img 
                        alt="Toyota Corolla" 
                        className="w-full h-full object-cover opacity-80" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSKMXoSP0E61G4_R-X2ViRDLpnys6TXWc53nt6vSO6olf2Q23K7_UYybrTR7Ms15ENDBIOaa2kZdpq1iotFLX669hhT5VKzpckHy6KHQOAAxOtPvgTTq-AFZa-4pbEdWJdqNF4daxZ0FQeAlWPX8wUNGJ2TrrL6w15yQ6Opsr_vaOxriv-HtQfJvwrp2TWr3QYin0XVbwVGF-E_6iCHOo1vt4JHbiXzNONBHMXX5g_WHsW-UJs8HIu0NCKaJV4s8TZvr-oHUALOZ3c"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div className="w-full sm:w-2/3 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-lg text-white">Solicitud #CRED-892</h3>
                        <span className="px-2 py-0.5 rounded border border-yellow-500/30 text-yellow-500 text-[10px] uppercase tracking-wider bg-yellow-500/5">En revisión</span>
                      </div>
                      <p className="text-sm text-steel-grey mb-6 font-light">Iniciado el 12 de Octubre, 2023</p>
                      <div className="relative py-2">
                        <div className="h-0.5 bg-white/10 w-full rounded-full">
                          <div className="h-full bg-accent-orange w-3/4 shadow-[0_0_10px_rgba(255,107,0,0.5)]"></div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-4">
                      <button className="text-xs text-steel-grey hover:text-white transition-colors underline underline-offset-4">Detalles</button>
                      <button className="text-xs bg-white text-black px-4 py-2 rounded hover:bg-accent-orange hover:text-white transition-colors">Continuar</button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <div className="bg-surface-dark p-6 rounded-lg border border-white/5">
              <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <h3 className="font-medium text-white text-sm uppercase tracking-wide">Notificaciones</h3>
                <span className="text-[10px] text-steel-grey cursor-pointer hover:text-white">Limpiar todo</span>
              </div>
              <div className="space-y-6">
                <NotificationItem 
                  title="Documentación Validada" 
                  desc="Tu comprobante de ingresos fue aceptado por el sistema." 
                  time="Hace 2h" 
                  active 
                />
                <NotificationItem 
                  title="Boleto Confirmado" 
                  desc="Compra del boleto #8921 exitosa." 
                  time="Ayer" 
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon: Icon, label, active }: { icon: any; label: string; active?: boolean }) {
  return (
    <Link 
      to="#" 
      className={cn(
        "flex items-center gap-4 px-4 py-3 text-sm font-light transition-all duration-200",
        active ? "text-white bg-white/5 border-r-2 border-accent-orange" : "text-steel-grey hover:text-white hover:bg-white/5"
      )}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </Link>
  );
}

function StatCard({ label, value, status, subtext, progress, icon: Icon }: any) {
  return (
    <div className="bg-surface-dark p-6 rounded-lg border border-white/5 hover:border-accent-orange/30 transition-all duration-300 flex flex-col justify-between h-40">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs uppercase tracking-widest text-steel-grey mb-2">{label}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-light text-white">{value}</h3>
            {status && <span className="text-xs text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded">{status}</span>}
          </div>
        </div>
        <Icon className="w-8 h-8 text-white/20 font-thin" />
      </div>
      {subtext && <p className="text-xs text-steel-grey font-light">{subtext}</p>}
      {progress !== undefined && (
        <div className="w-full bg-white/10 h-1 mt-auto rounded-full overflow-hidden">
          <div className="bg-accent-orange h-full" style={{ width: `${progress}%` }}></div>
        </div>
      )}
    </div>
  );
}

function NotificationItem({ title, desc, time, active }: any) {
  return (
    <div className={cn(
      "relative pl-6 border-l border-white/10 hover:border-accent-orange transition-colors group",
      active && "border-accent-orange"
    )}>
      {active && <div className="absolute -left-[3px] top-1.5 w-1.5 h-1.5 rounded-full bg-accent-orange"></div>}
      <p className="text-sm text-white font-normal group-hover:text-accent-orange transition-colors">{title}</p>
      <p className="text-xs text-steel-grey mt-1 font-light leading-relaxed">{desc}</p>
      <span className="text-[10px] text-white/30 mt-2 block">{time}</span>
    </div>
  );
}
