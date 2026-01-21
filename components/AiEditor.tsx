
import React, { useState, useRef, useCallback } from 'react';
import { geminiService } from '../services/geminiService';
import { EditSession } from '../types';
import { Sparkles, Upload, RotateCcw, Download, Wand2, X } from 'lucide-react';

export const AiEditor: React.FC = () => {
  const [session, setSession] = useState<EditSession>({
    originalImage: null,
    editedImage: null,
    isProcessing: false,
    prompt: '',
    error: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSession(prev => ({
          ...prev,
          originalImage: event.target?.result as string,
          editedImage: null,
          error: null
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!session.originalImage || !session.prompt) return;

    setSession(prev => ({ ...prev, isProcessing: true, error: null }));
    try {
      const result = await geminiService.editImage(session.originalImage, session.prompt);
      if (result) {
        setSession(prev => ({ ...prev, editedImage: result, isProcessing: false }));
      } else {
        setSession(prev => ({ ...prev, isProcessing: false, error: "AI не вернул изображение. Попробуйте другой запрос." }));
      }
    } catch (err: any) {
      setSession(prev => ({ ...prev, isProcessing: false, error: err.message || "Ошибка при редактировании." }));
    }
  };

  const handleReset = () => {
    setSession({
      originalImage: null,
      editedImage: null,
      isProcessing: false,
      prompt: '',
      error: null,
    });
  };

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = session.editedImage || session.originalImage || '';
    link.download = 'edited-vision.png';
    link.click();
  };

  return (
    <section className="min-h-screen py-32 px-6 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Sparkles className="text-indigo-400" />
            AI Фото-лаборатория
          </h2>
          <p className="text-neutral-400 max-w-lg mx-auto">
            Будущее креативной ретуши. Загрузите фото и опишите изменения словами для мгновенной трансформации с помощью Gemini 2.5 Flash Image.
          </p>
        </div>

        <div className="glass-effect rounded-3xl p-8 overflow-hidden">
          {!session.originalImage ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-neutral-700 rounded-2xl h-96 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 hover:bg-white/5 transition-all group"
            >
              <div className="p-4 bg-neutral-900 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <Upload className="text-neutral-400" />
              </div>
              <p className="text-neutral-400 font-medium">Перетащите фото сюда или нажмите для выбора</p>
              <p className="text-neutral-600 text-sm mt-2">Поддержка JPG, PNG, WEBP</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                className="hidden" 
                accept="image/*" 
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-neutral-900 flex items-center justify-center">
                <img 
                  src={session.editedImage || session.originalImage} 
                  className={`max-h-full object-contain transition-opacity duration-500 ${session.isProcessing ? 'opacity-50 blur-sm' : 'opacity-100'}`}
                  alt="Editor workspace"
                />
                
                {session.isProcessing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
                    <div className="animate-spin h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full mb-4"></div>
                    <p className="font-semibold text-white animate-pulse">Gemini переосмысляет ваше фото...</p>
                  </div>
                )}

                <button 
                  onClick={handleReset}
                  className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/80 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {session.error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm">
                  {session.error}
                </div>
              )}

              <div className="flex gap-4 items-end">
                <div className="flex-1 space-y-2">
                  <label className="text-xs uppercase tracking-widest text-neutral-500 font-bold ml-1">Инструкция</label>
                  <div className="relative">
                    <input 
                      type="text"
                      value={session.prompt}
                      onChange={(e) => setSession(prev => ({ ...prev, prompt: e.target.value }))}
                      placeholder='Напр.: "Сделай небо фиолетовым", "Добавь кинематографичное свечение", "Удали фон"'
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all pr-12"
                      onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
                      disabled={session.isProcessing}
                    />
                    <Wand2 className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-600 w-5 h-5" />
                  </div>
                </div>
                <button 
                  onClick={handleEdit}
                  disabled={session.isProcessing || !session.prompt}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-800 disabled:text-neutral-600 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2 whitespace-nowrap h-[50px]"
                >
                  Магия AI
                </button>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-neutral-800">
                <div className="flex gap-2">
                   <button 
                    onClick={() => setSession(prev => ({...prev, editedImage: null}))}
                    className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-all flex items-center gap-2 text-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    К оригиналу
                  </button>
                </div>
                <button 
                  onClick={downloadImage}
                  className="p-2 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 rounded-lg transition-all flex items-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" />
                  Сохранить шедевр
                </button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {['Сделай контрастное ч/б', 'Добавь теплый ретро-фильтр', 'Удали фон', 'Стиль масляной живописи'].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setSession(prev => ({ ...prev, prompt: suggestion }))}
                    className="text-xs bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-1.5 px-3 rounded-full transition-colors"
                  >
                    "{suggestion}"
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
