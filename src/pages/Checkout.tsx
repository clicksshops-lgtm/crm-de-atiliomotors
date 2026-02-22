import React, { useState } from 'react';
import { CreditCard, Mail, User, Smartphone, Shield, Check, Download, Share2, Wallet, Landmark } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';

export default function Checkout() {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Finalizar Compra</h1>
          <p className="text-steel-grey text-lg mt-1">Completa tus datos para procesar tu orden.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <section className="lg:col-span-5 order-2 lg:order-1 sticky top-24">
          <div className="bg-surface-dark rounded-2xl shadow-xl border border-white/5 overflow-hidden">
            <div className="p-6">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <ShoppingBagIcon className="w-5 h-5 text-accent-orange" />
                Resumen
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-surface-darker p-2 rounded-lg border border-white/5 shrink-0">
                    <TicketIcon className="w-5 h-5 text-steel-grey" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-semibold text-white">Paquete de Boletos (x3)</p>
                    <p className="text-xs text-steel-grey">Números asignados automáticamente</p>
                  </div>
                  <span className="text-sm font-bold text-white">$30.00</span>
                </div>
              </div>
              <div className="space-y-3 border-t border-white/5 pt-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-steel-grey">Subtotal</span>
                  <span className="font-medium text-white">$30.00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-steel-grey">Tasa de servicio</span>
                  <span className="font-medium text-green-500">Gratis</span>
                </div>
              </div>
              <div className="border-t border-white/5 mt-4 pt-4 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-sm text-steel-grey">Total a Pagar</span>
                </div>
                <span className="text-3xl font-extrabold text-accent-orange tracking-tight">$30.00</span>
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 order-1 lg:order-2 space-y-6">
          <div className="bg-surface-dark rounded-2xl shadow-xl border border-white/5 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent-orange/20 text-accent-orange text-xs border border-accent-orange/30">1</span>
              Información de Contacto
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="col-span-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-steel-grey mb-2 uppercase tracking-wider">Correo Electrónico</label>
                <div className="relative group">
                  <input className="w-full bg-surface-darker rounded-xl border-white/5 text-white focus:border-accent-orange focus:ring-accent-orange placeholder-steel-grey/50 text-sm py-3 pl-10" placeholder="ejemplo@correo.com" type="email"/>
                  <Mail className="absolute left-3 top-3 text-steel-grey w-5 h-5" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-steel-grey mb-2 uppercase tracking-wider">Nombre Completo</label>
                <div className="relative group">
                  <input className="w-full bg-surface-darker rounded-xl border-white/5 text-white focus:border-accent-orange focus:ring-accent-orange placeholder-steel-grey/50 text-sm py-3 pl-10" placeholder="Nombre" type="text"/>
                  <User className="absolute left-3 top-3 text-steel-grey w-5 h-5" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-steel-grey mb-2 uppercase tracking-wider">Teléfono</label>
                <div className="relative group">
                  <input className="w-full bg-surface-darker rounded-xl border-white/5 text-white focus:border-accent-orange focus:ring-accent-orange placeholder-steel-grey/50 text-sm py-3 pl-10" placeholder="+54 9 11..." type="tel"/>
                  <Smartphone className="absolute left-3 top-3 text-steel-grey w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-dark rounded-2xl shadow-xl border border-white/5 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent-orange/20 text-accent-orange text-xs border border-accent-orange/30">2</span>
              Método de Pago
            </h2>
            <div className="space-y-4">
              <PaymentOption icon={CreditCard} title="Tarjeta de Crédito / Débito" active />
              <PaymentOption icon={Wallet} title="Billetera Digital (Yappy, Nequi)" />
              <PaymentOption icon={Landmark} title="Transferencia Bancaria" />
            </div>
            
            <div className="mt-8">
              <button 
                onClick={() => setIsSuccess(true)}
                className="w-full bg-accent-orange hover:bg-orange-600 text-black text-lg font-extrabold py-4 px-6 rounded-xl shadow-lg shadow-accent-orange/10 transition-all transform active:scale-[0.99] flex items-center justify-center gap-3 group"
              >
                <Shield className="w-6 h-6 group-hover:animate-pulse" />
                Pagar $30.00 de forma segura
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Success Modal */}
      {isSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">
          <div className="bg-surface-dark border border-white/5 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="h-28 bg-surface-darker w-full relative border-b border-white/5">
              <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center border-8 border-surface-dark shadow-xl shadow-green-500/20">
                  <Check className="w-10 h-10 text-black font-bold" />
                </div>
              </div>
            </div>
            <div className="pt-14 pb-8 px-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">¡Pago Confirmado!</h3>
              <p className="text-steel-grey text-sm mb-8 leading-relaxed">Tu transacción ha sido procesada exitosamente. Hemos enviado el comprobante a tu correo.</p>
              <div className="flex flex-col gap-3">
                <button className="w-full bg-white hover:bg-gray-100 text-black font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors">
                  <Download className="w-5 h-5" />
                  Descargar Comprobante
                </button>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-2 text-accent-orange text-sm font-medium hover:underline"
                >
                  Volver al inicio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PaymentOption({ icon: Icon, title, active }: any) {
  return (
    <label className={cn(
      "relative flex items-center gap-4 p-5 border rounded-xl cursor-pointer transition-all bg-surface-darker",
      active ? "border-accent-orange ring-1 ring-accent-orange/20" : "border-white/5 hover:border-accent-orange/50"
    )}>
      <input type="radio" name="payment" defaultChecked={active} className="w-5 h-5 text-accent-orange focus:ring-accent-orange border-steel-grey bg-surface-dark" />
      <span className="font-bold text-white text-lg">{title}</span>
      <Icon className="ml-auto w-6 h-6 text-steel-grey" />
    </label>
  );
}

function ShoppingBagIcon(props: any) { return <ShoppingBag {...props} />; }
function TicketIcon(props: any) { return <Ticket {...props} />; }

import { ShoppingBag, Ticket } from 'lucide-react';
