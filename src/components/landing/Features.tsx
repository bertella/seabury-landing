
import React from 'react';
import { Cpu, ShieldCheck, Zap } from 'lucide-react';

interface FeaturesProps {
  t: any;
}

const iconMap: Record<string, React.ReactNode> = {
  cpu: <Cpu className="w-8 h-8 text-accent" />,
  shield: <ShieldCheck className="w-8 h-8 text-accent" />,
  zap: <Zap className="w-8 h-8 text-accent" />,
};

export const Features: React.FC<FeaturesProps> = ({ t }) => {
  return (
    <section className="py-24 bg-background border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">
            {t.features.tag}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            {t.features.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.features.cards.map((card: any, idx: number) => (
            <div 
              key={idx} 
              className="glass-card p-10 rounded-2xl group hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-6 p-4 bg-accent/5 rounded-xl inline-block group-hover:scale-110 transition-transform">
                {iconMap[card.icon]}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
