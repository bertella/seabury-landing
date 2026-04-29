
import React from 'react';
import { Button } from '@/components/ui/button';

interface CTASectionProps {
  t: any;
}

export const CTASection: React.FC<CTASectionProps> = ({ t }) => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden bg-primary rounded-[3rem] p-12 md:p-24 text-center">
          {/* Decorative accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {t.ctaSection.title}
            </h2>
            <p className="text-white/80 text-lg mb-10 leading-relaxed">
              {t.ctaSection.subtitle}
            </p>
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold px-10 h-14 rounded-full">
              {t.ctaSection.button}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
