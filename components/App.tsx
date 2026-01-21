
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarketplaceSolutions } from './components/MarketplaceSolutions';
import { AiEditor } from './components/AiEditor';
import { MarketAssistant } from './components/MarketAssistant';
import { Tab } from './types';
import { Mail, Instagram, Twitter, Linkedin, Send, MessageCircle, Phone } from 'lucide-react';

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
                  <div className="pt-8 text-white font-bold">
                    <p className="mb-4">По всем вопросам вы можете связаться со своим бизнес-партнером:</p>
                    <a href="tel:+79370789717" className="text-indigo-400 hover:text-indigo-300 transition-colors block mb-2">+7 (937) 078-97-17</a>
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
            <h2 className="text-3xl font-bold mb-4">Свяжитесь с <span className="text-indigo-500">Бизнес-партнером</span>.</h2>
            <p className="text-neutral-500 max-w-sm mb-6">По любым вопросам вы всегда можете обратиться к нам напрямую через мессенджеры или по телефону.</p>
            <div className="flex flex-col gap-2 text-neutral-400">
               <a href="tel:+79370789717" className="flex items-center gap-2 hover:text-white transition-colors">
                 <Phone className="w-4 h-4" /> +7 (937) 078-97-17
               </a>
            </div>
          </div>
          
          <div className="flex gap-4">
            <a 
              href="https://t.me/+79370789717" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 bg-neutral-900 rounded-2xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all flex flex-col items-center gap-2 min-w-[100px]"
            >
              <Send className="w-6 h-6" />
              <span className="text-xs font-bold">Telegram</span>
            </a>
            <a 
              href="https://wa.me/79370789717" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 bg-neutral-900 rounded-2xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all flex flex-col items-center gap-2 min-w-[100px]"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="text-xs font-bold">WhatsApp</span>
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-neutral-900 flex justify-between items-center text-xs text-neutral-600 uppercase tracking-widest font-bold">
          <span>© 2024 Marketplace Visionary Partner</span>
          <span>+7 (937) 078-97-17</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
