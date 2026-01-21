
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarketplaceSolutions } from './components/MarketplaceSolutions';
import { AiEditor } from './components/AiEditor';
import { MarketAssistant } from './components/MarketAssistant';
import { Tab } from './types';
import { Mail, Instagram, Twitter, Linkedin } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.SOLUTIONS);

  return (
    <div className="min-h-screen">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main>
        {activeTab === Tab.SOLUTIONS && (
          <>
            <Hero />
            <MarketplaceSolutions />
          </>
        )}

        {activeTab === Tab.AI_LAB && (
          <AiEditor />
        )}

        {activeTab === Tab.ASSISTANT && (
          <MarketAssistant />
        )}

        {activeTab === Tab.ABOUT && (
          <section className="min-h-screen pt-32 px-6 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
                  alt="Стратегическое партнерство" 
                  className="rounded-3xl w-full shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-8">Ваш стратегический партнер в цифровой торговле.</h2>
                <div className="space-y-6 text-neutral-400 leading-relaxed text-lg">
                  <p>
                    Мы предоставляем комплексную экосистему для брендов одежды, стремящихся к доминированию на маркетплейсах. 
                    Объединяя передовую AI-генерацию контента с глубоким пониманием производства, мы делаем ваш продукт 
                    заметным в перенасыщенном цифровом ландшафте.
                  </p>
                  <p>
                    Наш подход основан на данных и визуальном превосходстве. Будь то масштабирование локального бренда 
                    или оптимизация международной цепочки поставок, наши инструменты созданы для решения сложнейших задач современного e-commerce.
                  </p>
                  <div className="pt-8">
                    <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-sm">Наши компетенции</h4>
                    <ul className="grid grid-cols-2 gap-2 text-sm">
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> SEO на маркетплейсах</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Создание AI-активов</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Оптимизация логистики</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Защита бренда</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Контроль качества (QC)</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Глобальная дистрибуция</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="py-24 border-t border-neutral-900 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">Партнерство с <span className="text-indigo-500">Визионером</span>.</h2>
            <p className="text-neutral-500 max-w-sm">Поднимите свое присутствие на маркетплейсах с помощью наших интегрированных AI-решений.</p>
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="p-3 bg-neutral-900 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all"><Instagram /></a>
            <a href="#" className="p-3 bg-neutral-900 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all"><Twitter /></a>
            <a href="#" className="p-3 bg-neutral-900 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all"><Linkedin /></a>
            <a href="#" className="p-3 bg-neutral-900 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all"><Mail /></a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-neutral-900 flex justify-between items-center text-xs text-neutral-600 uppercase tracking-widest font-bold">
          <span>© 2024 Marketplace Visionary Partner</span>
          <span>Стратегическое внедрение AI</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
