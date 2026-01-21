
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-32">
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <span className="text-indigo-400 font-bold uppercase tracking-[0.3em] text-xs mb-8 block">Бизнес-партнер для маркетплейсов</span>
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tighter max-w-5xl mx-auto">
          УСКОРЬТЕ РОСТ НА <br />
          <span className="gradient-text">МАРКЕТПЛЕЙСАХ</span>
        </h1>
        <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          ИИ партнер для брендов одежды и каждого реселлера. 
          От генерации контента до стратегического AI-консалтинга.
        </p>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => document.getElementById('clothing')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-neutral-200 transition-all"
          >
            Наши решения
          </button>
          <a 
            href="https://t.me/sashazhegal" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glass-effect px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all border border-white/20 inline-block"
          >
            Стать партнером
          </a>
        </div>
      </div>
    </section>
  );
};
