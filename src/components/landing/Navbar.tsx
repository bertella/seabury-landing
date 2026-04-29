
'use client';

import React from 'react';
import { Plane, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Language } from '@/app/lib/translations';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: any;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, t }) => {
  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'es' : 'en');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg">
            <Plane className="w-6 h-6 text-white" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tighter text-white">
            SEABURY <span className="text-accent">SOLUTIONS</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-muted-foreground">
          <a href="#" className="hover:text-white transition-colors">{t.nav.solutions}</a>
          <a href="#" className="hover:text-white transition-colors">{t.nav.fleetSupport}</a>
          <a href="#" className="hover:text-white transition-colors">{t.nav.company}</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 mr-4 border-l border-white/10 pl-4">
            <span className={`text-xs ${lang === 'en' ? 'text-white font-bold' : 'text-muted-foreground'}`}>EN</span>
            <Switch checked={lang === 'es'} onCheckedChange={toggleLanguage} className="data-[state=checked]:bg-primary" />
            <span className={`text-xs ${lang === 'es' ? 'text-white font-bold' : 'text-muted-foreground'}`}>ES</span>
          </div>
          
          <Button className="hidden sm:inline-flex bg-primary hover:bg-primary/90 text-white font-semibold">
            {t.nav.cta}
          </Button>
        </div>
      </div>
    </nav>
  );
};
