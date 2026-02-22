import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  FolderOpen, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut, 
  Bell, 
  Search, 
  ClipboardCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Filter, 
  MoreVertical,
  Car,
  CreditCard,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function AdminPanel() {
  return (
    <div className="flex h-[calc(100vh-80px)] -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-72 bg-black border-r border-white/5 flex-shrink-0 flex flex-col h-full hidden md:flex">
        <div className="p-8 flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-white flex items-center justify-center text-black font-bold text-lg">
            A
          </div>
          <h1 className="text-white text-sm font-semibold tracking-wide uppercase">Atilio Hub Admin</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <p className="px-4 text-[10px] font-medium text-zinc-500 uppercase tracking-widest mb-4 mt-2">Menú Principal</p>
          <AdminSidebarLink icon={LayoutDashboard} label="Dashboard" />
          <AdminSidebarLink icon={Package} label="Inventario" />
          <AdminSidebarLink icon={FolderOpen} label="Solicitudes" badge="12" />
          <AdminSidebarLink icon={BarChart3} label="Analítica" active />
          <AdminSidebarLink icon={Users} label="Clientes" />
          
          <div className="pt-8 mt-4">
            <p className="px-4 text-[10px] font-medium text-zinc-500 uppercase tracking-widest mb-4">Configuración</p>
            <AdminSidebarLink icon={Settings} label="Ajustes" />
            <AdminSidebarLink icon={LogOut} label="Cerrar Sesión" />
          </div>
        </nav>

        <div className="p-6 border-t border-white/5 mt-auto">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-zinc-800 flex items-center justify-center text-white text-xs font-bold border border-white/10">
              CA
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">Carlos Admin</span>
              <span className="text-xs text-zinc-500">Super Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="bg-zinc-950 border-b border-white/5 h-16 flex items-center justify-between px-8 flex-shrink-0 z-10">
          <div className="flex items-center gap-4">
            <nav className="flex text-sm text-zinc-500">
              <span className="hover:text-zinc-300 cursor-pointer">Admin</span>
              <span className="mx-2 text-zinc-700">/</span>
              <span className="text-white font-medium">Panel de Moderación</span>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center bg-zinc-900 border border-white/5 rounded-md p-0.5">
              <button className="px-4 py-1.5 bg-zinc-800 rounded shadow-sm text-xs font-medium text-white">Mes</button>
              <button className="px-4 py-1.5 text-zinc-500 text-xs font-medium hover:text-white transition-colors">Año</button>
            </div>
            <button className="text-zinc-400 hover:text-blue-500 transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-8 pb-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/5 pb-6">
              <div>
                <h2 className="text-3xl font-light text-white tracking-tight">Gestión de Aprobaciones</h2>
                <p className="text-zinc-500 mt-2 font-light text-sm">Validación de créditos y moderación de publicaciones en Marketplace.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-zinc-900 border border-white/5 rounded px-3 py-1.5">
                  <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
                  <span className="text-xs text-zinc-300">8 Pendientes</span>
                </div>
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 group-hover:text-white transition-colors" />
                  <input 
                    className="pl-10 pr-4 py-2 bg-zinc-900 border border-white/5 rounded text-sm font-light text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-[240px] hover:border-zinc-600 transition-colors placeholder:text-zinc-600" 
                    placeholder="Buscar solicitud..." 
                    type="text"
                  />
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <AdminStatCard icon={ClipboardCheck} label="Por Revisar" value="12" badge="8 Nuevos" badgeColor="yellow" />
              <AdminStatCard icon={CheckCircle2} label="Aprobados" value="145" badge="+24 Hoy" badgeColor="green" />
              <AdminStatCard icon={XCircle} label="Rechazados" value="28" badge="3 Hoy" badgeColor="red" />
              <AdminStatCard icon={Clock} label="Tiempo Promedio" value="4.2h" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Credit Approvals */}
              <div className="space-y-6">
                <h3 className="text-xl font-light text-white mb-4 border-l-4 border-blue-500 pl-4">Aprobación de Créditos</h3>
                <CreditApprovalCard 
                  initials="LP" 
                  name="Luis Peralta" 
                  id="#CR-8922" 
                  vehicle="Toyota Corolla 2023" 
                  amount="$22,500" 
                  score={780} 
                  income="$3,200/mes" 
                  status="Pre-aprobado" 
                />
                <CreditApprovalCard 
                  initials="MR" 
                  name="Maria Rodriguez" 
                  id="#CR-8925" 
                  vehicle="Honda Civic 2021" 
                  amount="$18,900" 
                  score={650} 
                  income="$2,100/mes" 
                  status="Revisión" 
                  isWarning
                />
              </div>

              {/* Marketplace Moderation */}
              <div className="space-y-6">
                <h3 className="text-xl font-light text-white mb-4 border-l-4 border-orange-500 pl-4">Moderación Marketplace</h3>
                <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden hover:border-zinc-600 transition-all shadow-lg flex flex-col h-full max-h-[420px]">
                  <div className="relative h-48 bg-zinc-800 overflow-hidden group">
                    <img 
                      src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Car" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-white font-medium border border-white/10 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-orange-500" />
                      Reportado: Precio Sospechoso
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-white font-medium text-lg">Chevrolet Camaro SS</h4>
                      <span className="text-orange-500 font-mono font-medium">$15,000</span>
                    </div>
                    <p className="text-xs text-zinc-500 mb-4 line-clamp-2">Vendo urgente por viaje. Papeles al día. Unico dueño. Nunca chocado. Mantenimientos en concesionario oficial...</p>
                    <div className="mt-auto space-y-3">
                      <div className="flex items-center justify-between text-xs text-zinc-400 border-t border-white/5 pt-3">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-zinc-700 flex items-center justify-center text-[10px] text-white">JP</div>
                          <span>Juan Perez</span>
                        </div>
                        <span>Hace 2 horas</span>
                      </div>
                      <div className="flex items-center gap-3 pt-2">
                        <button className="flex-1 bg-white hover:bg-zinc-200 text-black py-2.5 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2 active:scale-[0.98]">
                          <CheckCircle2 className="w-4 h-4" />
                          Publicar
                        </button>
                        <button className="px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded transition-colors flex items-center justify-center active:scale-[0.98]">
                          <XCircle className="w-4 h-4" />
                        </button>
                        <div className="relative w-12 h-[42px] group/slider overflow-hidden rounded bg-zinc-800 border border-white/5 flex items-center justify-center cursor-e-resize hover:bg-zinc-700 transition-colors">
                          <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Moderation History Table */}
            <div className="bg-zinc-900 rounded-lg border border-white/5 overflow-hidden">
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-zinc-900/50">
                <h3 className="text-lg font-medium text-white">Historial de Moderación</h3>
                <div className="flex gap-2">
                  <button className="p-1.5 text-zinc-500 hover:text-white transition-colors rounded hover:bg-white/5"><Filter className="w-5 h-5" /></button>
                  <button className="p-1.5 text-zinc-500 hover:text-white transition-colors rounded hover:bg-white/5"><MoreVertical className="w-5 h-5" /></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-zinc-500 uppercase bg-black border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 font-medium tracking-wider">Elemento</th>
                      <th className="px-6 py-4 font-medium tracking-wider">Tipo</th>
                      <th className="px-6 py-4 font-medium tracking-wider">Moderador</th>
                      <th className="px-6 py-4 font-medium tracking-wider">Acción</th>
                      <th className="px-6 py-4 font-medium tracking-wider text-right">Tiempo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <ModerationHistoryRow 
                      icon={Car} 
                      title="Mazda CX-5 2022" 
                      type="Marketplace" 
                      moderator="Carlos Admin" 
                      action="Aprobado" 
                      time="Hace 10 min" 
                      isSuccess 
                    />
                    <ModerationHistoryRow 
                      icon={CreditCard} 
                      title="Crédito #9921" 
                      type="Financiamiento" 
                      moderator="Ana Reviewer" 
                      action="Rechazado" 
                      time="Hace 45 min" 
                    />
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function AdminSidebarLink({ icon: Icon, label, badge, active }: any) {
  return (
    <button className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all group",
      active ? "bg-white/5 text-white border-l-2 border-blue-500" : "text-zinc-400 hover:text-white hover:bg-white/5"
    )}>
      <Icon className={cn("w-5 h-5 group-hover:scale-105 transition-transform", active ? "text-blue-500" : "text-zinc-500")} />
      <span className="text-sm font-light">{label}</span>
      {badge && (
        <span className="ml-auto border border-white/10 text-zinc-400 text-[10px] px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}

function AdminStatCard({ icon: Icon, label, value, badge, badgeColor }: any) {
  const badgeColors: any = {
    yellow: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    green: "text-green-400 bg-green-400/10 border-green-400/20",
    red: "text-red-400 bg-red-400/10 border-red-400/20",
  };

  return (
    <div className="bg-zinc-900 rounded-lg p-6 border border-white/5 hover:border-zinc-700 transition-colors group">
      <div className="flex justify-between items-start mb-4">
        <div className="text-zinc-400 group-hover:text-white transition-colors">
          <Icon className="w-7 h-7" />
        </div>
        {badge && (
          <span className={cn("flex items-center text-xs px-2 py-0.5 rounded border", badgeColors[badgeColor] || "text-zinc-400 border-white/10")}>
            {badge}
          </span>
        )}
      </div>
      <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{label}</p>
      <h3 className="text-3xl font-light text-white mt-2 tracking-tight">{value}</h3>
    </div>
  );
}

function CreditApprovalCard({ initials, name, id, vehicle, amount, score, income, status, isWarning }: any) {
  return (
    <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden hover:border-zinc-600 transition-all shadow-lg group relative">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white font-medium border border-white/5">
              {initials}
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">{name}</h4>
              <p className="text-xs text-zinc-500">{id}</p>
            </div>
          </div>
          <span className={cn(
            "border text-[10px] px-2 py-0.5 rounded font-medium uppercase",
            isWarning ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" : "bg-blue-500/10 text-blue-500 border-blue-500/20"
          )}>
            {status}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <InfoItem label="Vehículo" value={vehicle} />
          <InfoItem label="Monto" value={amount} isMono />
          <div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Score</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="h-1.5 w-16 bg-zinc-800 rounded-full overflow-hidden">
                <div className={cn("h-full w-[85%]", score > 700 ? "bg-green-500" : "bg-yellow-500")} style={{ width: `${(score/1000)*100}%` }}></div>
              </div>
              <span className={cn("text-xs font-bold", score > 700 ? "text-green-400" : "text-yellow-500")}>{score}</span>
            </div>
          </div>
          <InfoItem label="Ingresos" value={income} />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2.5 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2 active:scale-[0.98]">
            <CheckCircle2 className="w-4 h-4" />
            Aprobar Crédito
          </button>
          <div className="relative w-12 h-[38px] group/slider overflow-hidden rounded bg-zinc-800 border border-white/5 flex items-center justify-center cursor-e-resize hover:bg-zinc-700 transition-colors">
            <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value, isMono }: any) {
  return (
    <div>
      <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{label}</p>
      <p className={cn("text-sm mt-1", isMono ? "text-white font-mono" : "text-zinc-300")}>{value}</p>
    </div>
  );
}

function ModerationHistoryRow({ icon: Icon, title, type, moderator, action, time, isSuccess }: any) {
  return (
    <tr className="bg-zinc-900 hover:bg-zinc-800/50 transition-colors">
      <td className="px-6 py-4 font-medium text-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-zinc-400">
            <Icon className="w-4 h-4" />
          </div>
          {title}
        </div>
      </td>
      <td className="px-6 py-4 text-zinc-400 font-light">{type}</td>
      <td className="px-6 py-4 text-zinc-300">{moderator}</td>
      <td className="px-6 py-4">
        <span className={cn(
          "text-[10px] uppercase px-2.5 py-1 rounded border font-semibold tracking-wider",
          isSuccess ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
        )}>
          {action}
        </span>
      </td>
      <td className="px-6 py-4 text-right text-zinc-500 font-mono text-xs">{time}</td>
    </tr>
  );
}
