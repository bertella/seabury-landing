
import React from 'react';
import { Plane } from 'lucide-react';

interface FooterProps {
  t: any;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="py-12 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="max-w-xs">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <Plane className="w-5 h-5 text-primary" />
              <span className="font-headline font-bold text-lg tracking-tighter text-white">
                SEABURY SOLUTIONS
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {t.footer.description}
            </p>
          </div>

          <div className="flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center md:text-left">
          <p className="text-xs text-muted-foreground">
            {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};
