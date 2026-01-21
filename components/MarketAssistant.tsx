
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Bot, User, Sparkles } from 'lucide-react';

export const MarketAssistant: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    {role: 'bot', text: "Здравствуйте! Я ваш AI-ассистент по стратегии на маркетплейсах. Спрашивайте меня о чем угодно: от ассортимента одежды до логистики и работы с фабриками."}
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: 'Вы — экспертный ассистент по стратегии на маркетплейсах. Вы помогаете пользователям оптимизировать их бизнес по продаже одежды на таких платформах, как Amazon, Wildberries, Ozon и Яндекс.Маркет. Сосредоточьтесь на карточках товаров, логике ассортимента и эффективности цепочки поставок. Отвечайте на русском языке.',
        },
      });

      const result = await chat.sendMessage({ message: userMessage });
      setMessages(prev => [...prev, { role: 'bot', text: result.text || "У меня возникли трудности с ответом. Попробуйте еще раз." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "Ошибка: Не удалось подключиться к AI-мозгу." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-12 px-6 flex justify-center">
      <div className="max-w-3xl w-full flex flex-col glass-effect rounded-3xl overflow-hidden border border-indigo-500/20">
        <div className="p-6 border-b border-neutral-800 flex items-center justify-between bg-indigo-500/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold">Marketplace AI Ассистент</h3>
              <p className="text-xs text-neutral-500">Работает на базе Gemini 3</p>
            </div>
          </div>
          <Sparkles className="text-indigo-400 w-5 h-5 animate-pulse" />
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 max-h-[60vh]">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`p-2 rounded-full h-fit ${msg.role === 'user' ? 'bg-indigo-600' : 'bg-neutral-800'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-4 rounded-2xl max-w-[85%] text-sm leading-relaxed ${msg.role === 'user' ? 'bg-indigo-500 text-white rounded-tr-none' : 'bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-tl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="p-2 rounded-full h-fit bg-neutral-800 animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-500 text-sm animate-pulse">
                Анализирую рыночные данные...
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-neutral-900/50 border-t border-neutral-800 flex gap-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Спросите о стратегии на маркетплейсе..."
            className="flex-1 bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="p-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
