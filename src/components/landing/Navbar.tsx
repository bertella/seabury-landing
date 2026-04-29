'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Plane } from 'lucide-react';

const Navbar = () => {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const productItems = [
    { name: 'Alkym', desc: 'Control de mantenimiento y activos', href: '/productos/alkym' },
    { name: 'Eauthority', desc: 'Gestión de seguridad operacional', href: '/productos/eauthority' },
    { name: 'EPAS', desc: 'Análisis de eficiencia y performance', href: '/productos/epas' },
    { name: 'SeaHFlight', desc: 'Gestión de vuelos y tripulación', href: '/productos/seahflight' },
    { name: 'SeaQ', desc: 'Gestión de calidad y cumplimiento', href: '/productos/seaq' },
    { name: 'SeaLog', desc: 'Registro técnico digital', href: '/productos/sealog' },
  ];

  // ESTILOS DE RESALTADO NARANJA CON GLOW (DIFUMINADO)
  const navLinkStyle = "relative group px-2 py-1 text-slate-700 hover:text-[#1E3F6E] text-sm font-bold transition-colors duration-300";
  
  const underlineStyle = `
    absolute bottom-[-4px] left-0 w-full h-[3px] 
    bg-gradient-to-r from-[#F05A28] to-[#ff8c66] 
    rounded-full transform scale-x-0 group-hover:scale-x-100 
    transition-transform duration-300 origin-left
    shadow-[0_0_10px_rgba(240,90,40,0.7)]
  `;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
      ? 'bg-white/95 backdrop-blur-md h-20 shadow-md border-b border-slate-200' 
      : 'bg-white h-32' /* Navbar más alto al inicio para alojar el logo grande */
    }`}>
      <div className="max-w-7xl mx-auto px-8 h-full">
        <div className="flex justify-between items-center h-full">
          
          {/* SUPER LOGO */}
          <Link href="/" className="flex-shrink-0 transition-all duration-500 transform hover:scale-105">
            <Image 
              src="/logo.svg" 
              alt="Seabury Solutions"
              width={320} // Ancho aumentado
              height={100} // Alto aumentado
              priority 
              className={`w-auto transition-all duration-500 object-contain ${
                scrolled ? 'h-14' : 'h-24' /* De 14 a 24 es un cambio visual fuerte */
              }`}
            />
          </Link>

          {/* NAVEGACIÓN PRINCIPAL */}
          <div className="hidden md:flex items-center gap-x-8 h-full">
            
            <Link href="/" className={navLinkStyle}>
              Inicio
              <div className={underlineStyle} />
            </Link>

            {/* PRODUCTOS DROPDOWN */}
            <div 
              className="relative h-full flex items-center group"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}
            >
              <button className={`relative flex items-center text-sm font-bold transition-all duration-300 ${isProductsOpen ? 'text-[#1E3F6E]' : 'text-slate-700'}`}>
                Productos 
                <ChevronDown size={14} className={`ml-1 transition-transform duration-300 ${isProductsOpen ? 'rotate-180' : ''}`} />
                {/* Resaltador dinámico para Productos */}
                <div className={`absolute bottom-[-4px] left-0 w-full h-[3px] bg-gradient-to-r from-[#F05A28] to-[#ff8c66] rounded-full transition-transform duration-300 origin-left shadow-[0_0_10px_rgba(240,90,40,0.7)] ${isProductsOpen ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
              
              <div className={`absolute top-[70%] left-[-20px] w-[520px] bg-white border border-slate-200 shadow-2xl rounded-2xl p-5 grid grid-cols-2 gap-4 transition-all duration-300 ${
                isProductsOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
              }`}>
                {productItems.map((item, idx) => (
                  <Link key={idx} href={item.href} className="flex flex-col p-4 hover:bg-orange-50/40 rounded-xl group/item transition-all duration-300 border border-transparent hover:border-orange-100">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-[#1E3F6E]">{item.name}</span>
                      <Plane 
                        size={18} 
                        className="opacity-0 -translate-x-4 translate-y-2 rotate-45 group-hover/item:opacity-100 group-hover/item:translate-x-0 group-hover/item:translate-y-0 transition-all duration-500 text-[#F05A28]" 
                      />
                    </div>
                    <span className="text-[11px] text-slate-500 uppercase tracking-widest mt-1 font-medium">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/digital" className={navLinkStyle}>
              Transformación Digital
              <div className={underlineStyle} />
            </Link>

            <Link href="/certs" className={navLinkStyle}>
              Certificaciones
              <div className={underlineStyle} />
            </Link>

            <Link href="/about" className={navLinkStyle}>
              Nosotros
              <div className={underlineStyle} />
            </Link>
          </div>

          {/* BOTÓN CTA */}
          <div className="hidden md:flex items-center">
            <Link 
              href="/contact" 
              className="bg-[#F05A28] text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-[#1E3F6E] hover:shadow-[0_0_20px_rgba(240,90,40,0.4)] transition-all duration-300 shadow-lg active:scale-95"
            >
              Request Demo
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;