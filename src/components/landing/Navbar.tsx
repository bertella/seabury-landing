'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Plane, Menu, X, Plus, Minus } from 'lucide-react';

const Navbar = () => {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isAreasOpen, setIsAreasOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const productItems = [
    { name: 'Alkym', desc: 'Mantenimiento y activos', href: '/productos/alkym' },
    { name: 'Eauthority', desc: 'Seguridad operacional', href: '/productos/eauthority' },
    { name: 'EPAS', desc: 'Eficiencia y performance', href: '/productos/epas' },
    { name: 'SeaHFlight', desc: 'Vuelos y tripulación', href: '/productos/seahflight' },
    { name: 'SeaQ', desc: 'Calidad y cumplimiento', href: '/productos/seaq' },
    { name: 'SeaLog', desc: 'Registro técnico digital', href: '/productos/sealog' },
  ];

  const areaItems = [
    { name: 'Airlines', href: '/areas/airlines' },
    { name: 'MROs', href: '/areas/mros' },
    { name: 'Regulators', href: '/areas/regulators' },
    { name: 'Defense', href: '/areas/defense' },
  ];

  // TIPOGRAFÍA AGRANDADA Y ESPACIADO RELLENO
  // Subimos de text-sm a text-base (16px) y añadimos tracking-tight para elegancia
  const navLinkStyle = "relative group px-3 py-2 text-slate-700 hover:text-[#1E3F6E] text-sm xl:text-[15px] font-extrabold transition-colors duration-300 whitespace-nowrap tracking-tight";
  const underlineStyle = "absolute bottom-[-2px] left-0 w-full h-[3px] bg-gradient-to-r from-[#F05A28] to-[#ff8c66] rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left shadow-[0_0_12px_rgba(240,90,40,0.8)]";

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-white/95 backdrop-blur-md h-20 shadow-md' : 'bg-white h-28'
    }`}>
      <div className="max-w-[1536px] mx-auto px-6 h-full">
        <div className="flex justify-between items-center h-full">
          
          {/* LOGO MÁS GRANDE */}
          <Link href="/" className="flex-shrink-0 transition-all duration-500">
            <Image 
              src="/logo.svg" 
              alt="Seabury Solutions"
              width={260} // Aumentado
              height={80}
              priority 
              className={`w-auto transition-all duration-500 object-contain ${
                scrolled ? 'h-10' : 'h-16 lg:h-20' // Logo mucho más alto
              }`}
            />
          </Link>

          {/* DESKTOP MENU - Gap aumentado para cubrir espacio */}
          <div className="hidden lg:flex items-center gap-x-4 xl:gap-x-7 h-full">
            <Link href="/" className={navLinkStyle}>Inicio<div className={underlineStyle} /></Link>

            {/* Productos Dropdown */}
            <div className="relative h-full flex items-center group" onMouseEnter={() => setIsProductsOpen(true)} onMouseLeave={() => setIsProductsOpen(false)}>
              <button className="flex items-center text-sm xl:text-[15px] font-extrabold text-slate-700 hover:text-[#1E3F6E] whitespace-nowrap tracking-tight">
                Productos <ChevronDown size={16} className={`ml-1 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
                <div className={`absolute bottom-[30%] left-0 w-full h-[3px] bg-gradient-to-r from-[#F05A28] to-[#ff8c66] rounded-full transition-transform duration-300 shadow-[0_0_10px_rgba(240,90,40,0.7)] ${isProductsOpen ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
              
              {/* Dropdown Ajustado */}
              <div className={`absolute top-[75%] left-[-150px] w-[500px] bg-white border border-slate-100 shadow-2xl rounded-3xl p-6 grid grid-cols-2 gap-4 transition-all duration-300 ${isProductsOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                {productItems.map((item, idx) => (
                  <Link key={idx} href={item.href} className="flex flex-col p-3 hover:bg-orange-50/50 rounded-2xl group/item transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-bold text-[#1E3F6E]">{item.name}</span>
                      <Plane size={16} className="opacity-0 -translate-x-3 rotate-45 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-[#F05A28]" />
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase font-medium mt-1">{item.desc}</p>
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/digital" className={navLinkStyle}>Transformación Digital<div className={underlineStyle} /></Link>

            {/* Áreas Dropdown */}
            <div className="relative h-full flex items-center group" onMouseEnter={() => setIsAreasOpen(true)} onMouseLeave={() => setIsAreasOpen(false)}>
              <button className="flex items-center text-sm xl:text-[15px] font-extrabold text-slate-700 hover:text-[#1E3F6E] whitespace-nowrap tracking-tight">
                Áreas <ChevronDown size={16} className={`ml-1 transition-transform ${isAreasOpen ? 'rotate-180' : ''}`} />
                <div className={`absolute bottom-[30%] left-0 w-full h-[3px] bg-gradient-to-r from-[#F05A28] to-[#ff8c66] rounded-full transition-transform duration-300 shadow-[0_0_10px_rgba(240,90,40,0.7)] ${isAreasOpen ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
              <div className={`absolute top-[75%] left-0 w-56 bg-white border border-slate-100 shadow-2xl rounded-2xl p-3 transition-all ${isAreasOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                {areaItems.map((area, idx) => (
                  <Link key={idx} href={area.href} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-[#1E3F6E] rounded-xl transition-all">{area.name}</Link>
                ))}
              </div>
            </div>

            <Link href="/certs" className={navLinkStyle}>Certificaciones y Membresías<div className={underlineStyle} /></Link>
            <Link href="/about" className={navLinkStyle}>Acerca de Nosotros<div className={underlineStyle} /></Link>

            {/* BOTÓN CTA MÁS ROBUSTO */}
            <Link href="/contact" className="bg-[#F05A28] text-white px-7 py-3 rounded-xl font-black text-sm hover:bg-[#1E3F6E] hover:shadow-[0_8px_20px_rgba(240,90,40,0.3)] transition-all ml-4 scale-110">
              Demo
            </Link>
          </div>

          {/* MOBILE BUTTON */}
          <div className="lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-700">
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU (Mantiene tu lógica de acordeón) */}
      <div className={`fixed inset-0 top-[80px] bg-white z-40 lg:hidden transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col gap-y-6 h-full overflow-y-auto">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 border-b pb-4">Inicio</Link>
          
          <div>
            <button onClick={() => setMobileProductsOpen(!mobileProductsOpen)} className="flex justify-between items-center w-full text-xl font-bold text-slate-800 border-b pb-4">
              Productos {mobileProductsOpen ? <Minus size={24} className="text-[#F05A28]" /> : <Plus size={24} />}
            </button>
            <div className={`overflow-hidden transition-all ${mobileProductsOpen ? 'max-h-[500px] mt-4' : 'max-h-0'}`}>
              <div className="grid grid-cols-1 gap-4 pl-4 border-l-4 border-orange-500">
                {productItems.map((item, idx) => (
                  <Link key={idx} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-slate-600 font-bold">{item.name}</Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/digital" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 border-b pb-4">Transformación Digital</Link>
          
          <div>
            <button onClick={() => setMobileAreasOpen(!mobileAreasOpen)} className="flex justify-between items-center w-full text-xl font-bold text-slate-800 border-b pb-4">
              Áreas {mobileAreasOpen ? <Minus size={24} className="text-[#F05A28]" /> : <Plus size={24} />}
            </button>
            <div className={`overflow-hidden transition-all ${mobileAreasOpen ? 'max-h-[300px] mt-4' : 'max-h-0'}`}>
              <div className="grid grid-cols-1 gap-4 pl-4 border-l-4 border-orange-500">
                {areaItems.map((area, idx) => (
                  <Link key={idx} href={area.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-slate-600 font-bold">{area.name}</Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/certs" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 border-b pb-4">Certificaciones</Link>
          <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 border-b pb-4">Nosotros</Link>
          
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-[#F05A28] text-white text-center py-5 rounded-2xl font-black text-xl mt-4 shadow-xl">Request Demo</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;