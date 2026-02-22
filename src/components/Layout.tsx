import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, Heart, User, Menu, Car, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Financiamiento', path: '/financiamiento' },
    { name: 'Motosan', path: '/motosan' },
    { name: 'Sorteos', path: '/sorteos' },
    { name: 'Admin', path: '/admin' },
  ];

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b",
        isScrolled 
          ? "bg-background-dark/80 backdrop-blur-md border-white/5 py-3" 
          : "bg-background-dark border-transparent py-5"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-surface-dark border border-white/10 rounded-lg flex items-center justify-center text-white">
              <Car className="w-6 h-6" />
            </div>
            <h1 className="text-white text-xl font-black tracking-tight hidden sm:block">Atilio Hub</h1>
          </Link>

          <div className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-steel-grey group-focus-within:text-accent-orange transition-colors" />
              </div>
              <input 
                className="block w-full pl-10 pr-3 py-2.5 border border-white/5 rounded-lg leading-5 bg-surface-dark text-white placeholder-steel-grey focus:outline-none focus:bg-surface-darker focus:border-accent-orange focus:ring-1 focus:ring-accent-orange sm:text-sm transition-all duration-200" 
                placeholder="Buscar por marca, modelo o tipo..." 
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden lg:flex gap-6 text-sm font-medium text-steel-grey items-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path} 
                  className={cn(
                    "hover:text-white transition-all",
                    location.pathname === link.path ? "text-white font-semibold" : ""
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            
            <div className="h-6 w-px bg-white/10 hidden lg:block"></div>
            
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-full hover:bg-white/5 text-steel-grey hover:text-white transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full"></span>
              </button>
              <button className="p-2 rounded-full hover:bg-white/5 text-steel-grey hover:text-white transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <Link to="/dashboard" className="flex items-center gap-2 hover:bg-white/5 py-1.5 px-3 rounded-full transition-colors group">
                <User className="w-5 h-5 text-steel-grey group-hover:text-white" />
                <span className="text-sm font-medium text-steel-grey group-hover:text-white hidden xl:block">Mi Cuenta</span>
              </Link>
              <button 
                className="lg:hidden p-2 text-steel-grey"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-surface-dark border-b border-white/10 p-4 space-y-4">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className="text-steel-grey hover:text-white py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-surface-darker text-white pt-16 pb-8 border-t border-white/5 mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/10 border border-white/10 rounded flex items-center justify-center text-white">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-xl font-black">Atilio Hub</span>
            </div>
            <p className="text-steel-grey text-sm leading-relaxed">
              Conectamos personas con sus vehículos soñados. La red de concesionarios más confiable del país.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Empresa</h4>
            <ul className="space-y-2 text-sm text-steel-grey">
              <li><Link to="#" className="hover:text-white transition-colors">Sobre Nosotros</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Carreras</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Soporte</h4>
            <ul className="space-y-2 text-sm text-steel-grey">
              <li><Link to="#" className="hover:text-white transition-colors">Centro de Ayuda</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Términos y Condiciones</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Suscríbete</h4>
            <p className="text-sm text-steel-grey mb-4">Recibe las últimas ofertas y novedades.</p>
            <div className="flex gap-2">
              <input 
                className="w-full bg-surface-dark border border-white/10 rounded-lg text-sm text-white placeholder-steel-grey focus:ring-1 focus:ring-accent-orange focus:border-accent-orange p-2" 
                placeholder="Email" 
                type="email"
              />
              <button className="bg-accent-orange p-2 rounded-lg hover:bg-orange-600 transition-colors text-white">
                <Menu className="w-5 h-5 rotate-90" />
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-steel-grey">© 2024 Atilio Hub. Todos los derechos reservados.</p>
          <div className="flex gap-6 text-sm text-steel-grey">
            <span>Español</span>
            <span>Argentina</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
