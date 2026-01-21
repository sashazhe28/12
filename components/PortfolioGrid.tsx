
import React from 'react';
import { PortfolioItem } from '../types';

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Neon Odyssey',
    category: 'Digital Art',
    imageUrl: 'https://picsum.photos/seed/neon/800/600',
    description: 'An exploration of urban light and shadow.'
  },
  {
    id: '2',
    title: 'Ethereal Structures',
    category: 'Architecture',
    imageUrl: 'https://picsum.photos/seed/arch/800/600',
    description: 'Minimalist approach to modern geometry.'
  },
  {
    id: '3',
    title: 'Organic Patterns',
    category: 'Photography',
    imageUrl: 'https://picsum.photos/seed/nature/800/600',
    description: 'Capturing the hidden symmetries of the forest.'
  },
  {
    id: '4',
    title: 'The Digital Canvas',
    category: 'UI/UX Design',
    imageUrl: 'https://picsum.photos/seed/ui/800/600',
    description: 'Redefining interactions in spatial computing.'
  },
  {
    id: '5',
    title: 'Primal Soul',
    category: 'Branding',
    imageUrl: 'https://picsum.photos/seed/brand/800/600',
    description: 'Visual identity for the modern nomad.'
  },
  {
    id: '6',
    title: 'Quantum Drift',
    category: 'CGI',
    imageUrl: 'https://picsum.photos/seed/cgi/800/600',
    description: 'Visualizing data flows in abstract space.'
  }
];

export const PortfolioGrid: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {PORTFOLIO_ITEMS.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
              <img 
                src={item.imageUrl} 
                alt={item.title}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <button className="px-6 py-2 bg-white text-black font-semibold rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  View Case Study
                </button>
              </div>
            </div>
            <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">{item.category}</p>
            <h3 className="text-2xl font-bold mb-2 group-hover:text-indigo-300 transition-colors">{item.title}</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
