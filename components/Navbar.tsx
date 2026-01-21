
import React from 'react';
import { Tab } from '../types';

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="glass-effect rounded-full px-6 py-2 flex gap-6 md:gap-8 items-center">
        <button
          onClick={() => setActiveTab(Tab.SOLUTIONS)}
          className={`text-sm font-medium transition-colors ${activeTab === Tab.SOLUTIONS ? 'text-white underline decoration-indigo-500 underline-offset-4' : 'text-neutral-500 hover:text-neutral-300'}`}
        >
          Решения
        </button>
        <button
          onClick={() => setActiveTab(Tab.AI_LAB)}
          className={`text-sm font-medium transition-colors ${activeTab === Tab.AI_LAB ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
        >
          AI Лаборатория
        </button>
        <button
          onClick={() => setActiveTab(Tab.ASSISTANT)}
          className={`text-sm font-medium transition-colors ${activeTab === Tab.ASSISTANT ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
        >
          Ассистент
        </button>
        <button
          onClick={() => setActiveTab(Tab.ABOUT)}
          className={`text-sm font-medium transition-colors ${activeTab === Tab.ABOUT ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
        >
          Партнерство
        </button>
      </div>
    </nav>
  );
};
