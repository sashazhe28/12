
import React, { useState, useRef } from 'react';
import { Camera, CreditCard, PlayCircle, UserCheck, MessageSquare, Factory, GraduationCap, FileText, Layout, Video as VideoIcon, Users, Film, Phone, Send, MessageCircle, Volume2, VolumeX } from 'lucide-react';

// --- КОНФИГУРАЦИЯ ДАННЫХ ---
const USER_IMAGES = [
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/1.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/2.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/3.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/5.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/8.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/9.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/1.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/2.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/3.png',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/5.png'
];

const CLOTHING_IMAGES = USER_IMAGES;

const OPTIMIZED_CARDS_DATA = [
  { 
    image: 'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-01-21%20%D0%B2%2019.30.47.png',
  },
  { 
    image: 'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-01-21%20%D0%B2%2019.30.57.png',
  },
  { 
    image: 'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-01-21%20%D0%B2%2019.31.10.png',
  },
  { 
    image: 'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-01-21%20%D0%B2%2019.31.25.png',
  },
];

const INFLUENCER_VIDEOS = [
  'https://ee67a49f-ec67-40dd-9709-81d9ae3279d9.selstorage.ru/%D0%B0%D0%B2%D0%B0%D1%82%D0%B0%D1%80%D1%8B.mp4',
  'https://ee67a49f-ec67-40dd-9709-81d9ae3279d9.selstorage.ru/ec36901e-53fe-4fd9-b046-413d660a6b6b.mp4',
  'https://ee67a49f-ec67-40dd-9709-81d9ae3279d9.selstorage.ru/man_confidently_walking_on_Moscow_street_in_men_s_hoodie_with_a_modern__asymmetrical_de1742294229592.mp4',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/0121%20(1)(1).mp4',
  'https://94fdac47-9420-4091-bd1e-d9a15e6474d3.selstorage.ru/0121%20(1).mp4'
];

const AD_CREATIVE_VIDEOS = [
  'https://ee67a49f-ec67-40dd-9709-81d9ae3279d9.selstorage.ru/Professional_Mode_The_boots_step_to_the_side.mp4',
  'https://ee67a49f-ec67-40dd-9709-81d9ae3279d9.selstorage.ru/kling_20251108_Image_to_Video_A_leopard__1616_0.mp4',
  'https://ee67a49f-ec67-40dd-9709-81d9ae3279d9.selstorage.ru/32d7a887-3f16-4945-9a5c-450bd7b3568a.mp4',
  'https://ee67a49f-ec67-40dd-9709-81d9ae3279d9.selstorage.ru/Professional_Mode_rotating_camera_around_a_giant_p.mp4',
  'https://ee67a49f-ec67-40dd-9709-81d9ae3279d9.selstorage.ru/kling_20251108_Image_to_Video_A_luxuriou_1707_0.mp4'
];

const SectionHeader: React.FC<{ title: string; subtitle: string; icon: React.ReactNode }> = ({ title, subtitle, icon }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
        {icon}
      </div>
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
    </div>
    <p className="text-neutral-400 text-lg max-w-2xl">{subtitle}</p>
  </div>
);

const MarketplaceCard: React.FC<{ image: string }> = ({ image }) => (
  <div className="flex flex-col glass-effect rounded-[2.5rem] overflow-hidden border border-white/10 group transition-all hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/10 bg-neutral-900/40">
    <div className="relative aspect-[4/5] overflow-hidden">
      <img 
        src={image} 
        alt="Product concept" 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
      />
    </div>
  </div>
);

const VideoCard: React.FC<{ url: string; aspectRatio: string }> = ({ url, aspectRatio }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const newMutedState = !videoRef.current.muted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  const handleMouseEnter = () => {
    videoRef.current?.play();
    setIsPlaying(true);
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
    setIsPlaying(false);
  };

  return (
    <div 
      className={`relative overflow-hidden glass-effect bg-black border border-white/5 group ${aspectRatio}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video 
        ref={videoRef}
        src={url} 
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity cursor-pointer" 
        loop 
        muted={isMuted}
        playsInline
      />
      
      {/* Кнопка управления звуком */}
      <button 
        onClick={toggleMute}
        className="absolute bottom-4 right-4 p-2.5 rounded-full glass-effect border border-white/20 text-white z-20 hover:scale-110 transition-transform bg-black/40 backdrop-blur-md"
        aria-label={isMuted ? "Включить звук" : "Выключить звук"}
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* Индикатор воспроизведения (виден когда не проигрывается) */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity bg-black/20">
          <PlayCircle className="text-white/40 w-10 h-10" />
        </div>
      )}
    </div>
  );
};

export const MarketplaceSolutions: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-32">
      
      {/* 1. Работа с одеждой и вещами */}
      <section id="clothing">
        <SectionHeader 
          icon={<Camera />}
          title="Работа с одеждой и вещами" 
          subtitle="Курируемая коллекция модных изделий, готовых к размещению на маркетплейсах."
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CLOTHING_IMAGES.map((url, i) => (
            <div key={i} className="aspect-[3/4] rounded-xl overflow-hidden glass-effect group">
              <img src={url} alt={`Одежда ${i+1}`} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* 2. Работа с карточками товаров */}
      <section id="cards">
        <SectionHeader 
          icon={<CreditCard />}
          title="Оптимизация карточек товаров" 
          subtitle="Премиальный визуал и высококонверсионный дизайн карточек для вашего каталога. Только чистая эстетика без лишнего шума."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {OPTIMIZED_CARDS_DATA.map((data, i) => (
            <MarketplaceCard key={i} image={data.image} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <p className="text-neutral-500 text-sm max-w-xl text-center italic">
            * Визуальное превосходство: примеры оптимизированных AI-активов для карточек товаров.
          </p>
        </div>
      </section>

      {/* 3. Бизнес-аватары и инфлюенсеры */}
      <section id="influencers">
        <SectionHeader 
          icon={<Users />}
          title="Бизнес-аватары и инфлюенсеры" 
          subtitle="Создание цифровых лиц бренда: от виртуальных амбассадоров до экспертных аватаров для социальных сетей."
        />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {INFLUENCER_VIDEOS.map((url, i) => (
            <div key={url} className="rounded-2xl overflow-hidden">
               <VideoCard url={url} aspectRatio="aspect-[9/16]" />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Креативы для Reels, Shorts и рекламы */}
      <section id="creatives">
        <SectionHeader 
          icon={<Film />}
          title="Креативы для Reels, Shorts и рекламы" 
          subtitle="Трендовый вертикальный контент и рекламные ролики, оптимизированные для максимального удержания внимания и вовлечения аудитории."
        />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {AD_CREATIVE_VIDEOS.map((url, i) => (
            <div key={url} className="rounded-xl overflow-hidden">
              <VideoCard url={url} aspectRatio="aspect-[9/16]" />
            </div>
          ))}
        </div>
      </section>

      {/* 5. Чат-бот для общения с клиентами */}
      <section id="chatbot" className="glass-effect rounded-3xl p-12 border border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-transparent">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader 
              icon={<MessageSquare />}
              title="Интеллектуальный чат-бот" 
              subtitle="Автоматизированная поддержка клиентов 24/7, адаптированная под специфику маркетплейсов."
            />
            <ul className="space-y-4 text-neutral-400">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Поддержка мультиязычности для международных отправок</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Автоматические рекомендации размеров на основе параметров клиента</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Интеграция с данными об остатках и статусах доставки в реальном времени</li>
            </ul>
          </div>
          <div className="bg-neutral-900/50 rounded-2xl p-6 border border-neutral-800 h-64 flex flex-col justify-end">
            <div className="space-y-4">
              <div className="bg-indigo-600 self-start p-3 rounded-2xl rounded-bl-none text-sm max-w-[80%]">
                Чем я могу помочь вашему магазину сегодня?
              </div>
              <div className="bg-neutral-800 self-end p-3 rounded-2xl rounded-br-none text-sm max-w-[80%] text-neutral-300">
                Покажи аналитику по моей новой линейке одежды.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Контент-завод */}
      <section id="factory">
        <div className="relative overflow-hidden rounded-3xl p-12 glass-effect">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] pointer-events-none"></div>
          <SectionHeader 
            icon={<Factory />}
            title="Контент-завод для автоматизации создания контента" 
            subtitle="Уникальная система, объединяющая мощность нескольких нейросетей для автоматического создания контента. Это значительно снижает стоимость подготовки товаров к продаже и ускоряет рост выручки."
          />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-neutral-900/40 rounded-2xl border border-neutral-800 flex flex-col h-full hover:border-indigo-500/50 transition-all group">
              <div className="mb-6 p-3 bg-indigo-500/10 rounded-xl w-fit text-indigo-400 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-xl text-white mb-4 underline decoration-indigo-500/30">Нейросеть №1: Тексты</h4>
              <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                Автоматически пишет профессиональные описания для каждой карточки товара, оптимизированные под поисковые алгоритмы маркетплейсов.
              </p>
              <div className="mt-auto text-xs font-black text-indigo-500 uppercase tracking-widest bg-indigo-500/5 py-2 px-3 rounded-lg border border-indigo-500/10 text-center">Описание товаров</div>
            </div>
            
            <div className="p-8 bg-neutral-900/40 rounded-2xl border border-neutral-800 flex flex-col h-full hover:border-indigo-500/50 transition-all group">
              <div className="mb-6 p-3 bg-indigo-500/10 rounded-xl w-fit text-indigo-400 group-hover:scale-110 transition-transform">
                <Layout className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-xl text-white mb-4 underline decoration-indigo-500/30">Нейросеть №2: Карточки</h4>
              <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                Создает сами карточки товаров: от ретуши и подбора фона до внедрения инфографики, повышающей конверсию в покупку.
              </p>
              <div className="mt-auto text-xs font-black text-indigo-500 uppercase tracking-widest bg-indigo-500/5 py-2 px-3 rounded-lg border border-indigo-500/10 text-center">Генерация карточек</div>
            </div>
            
            <div className="p-8 bg-neutral-900/40 rounded-2xl border border-neutral-800 flex flex-col h-full hover:border-indigo-500/50 transition-all group">
              <div className="mb-6 p-3 bg-indigo-500/10 rounded-xl w-fit text-indigo-400 group-hover:scale-110 transition-transform">
                <VideoIcon className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-xl text-white mb-4 underline decoration-indigo-500/30">Нейросеть №3: Видео</h4>
              <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                На основе созданных карточек и фото автоматически генерирует динамичные видеообзоры, привлекающие больше внимания.
              </p>
              <div className="mt-auto text-xs font-black text-indigo-500 uppercase tracking-widest bg-indigo-500/5 py-2 px-3 rounded-lg border border-indigo-500/10 text-center">Создание видео</div>
            </div>
          </div>
          <div className="mt-12 p-8 bg-gradient-to-r from-indigo-900/20 to-transparent rounded-2xl border-l-4 border-indigo-500">
            <h5 className="text-white font-bold text-lg mb-2">Эффективность производства</h5>
            <p className="text-indigo-200/80 leading-relaxed">
              Комбинация этих технологий позволяет нам создать настоящий <span className="text-white font-bold italic">Контент-завод</span>. Мы кратно снижаем ваши издержки на производство контента и обеспечиваем молниеносный вывод новых коллекций в продажу.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Корпоративное обучение команд */}
      <section id="training">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="relative aspect-video rounded-3xl overflow-hidden glass-effect border border-white/10 group">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20">
                  <PlayCircle className="text-white w-8 h-8" />
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <SectionHeader 
              icon={<GraduationCap />}
              title="Корпоративное обучение" 
              subtitle="Подготовка команд к работе в новой AI-реальности маркетплейсов."
            />
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-indigo-500 font-bold text-xl">01</div>
                <div>
                  <h5 className="font-bold text-white">AI-воркшопы для контент-менеджеров</h5>
                  <p className="text-sm text-neutral-500">Мастер-классы по промпт-инжинирингу для создания визуалов и описаний.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-indigo-500 font-bold text-xl">02</div>
                <div>
                  <h5 className="font-bold text-white">Стратегические сессии для фаундеров</h5>
                  <p className="text-sm text-neutral-500">Внедрение AI-инструментов в операционную деятельность и логистику.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-indigo-500 font-bold text-xl">03</div>
                <div>
                  <h5 className="font-bold text-white">Аудит компетенций</h5>
                  <p className="text-sm text-neutral-500">Оценка готовности команды к автоматизации и разработка плана обучения.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Поддержка и связь */}
      <section id="contact" className="py-12">
        <div className="glass-effect rounded-[3rem] p-12 text-center border border-indigo-500/30 bg-gradient-to-b from-indigo-500/10 to-transparent relative overflow-hidden">
           <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-500/20 blur-[100px] pointer-events-none"></div>
           <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-500/20 blur-[100px] pointer-events-none"></div>
           
           <h2 className="text-4xl font-black mb-6">Остались вопросы?</h2>
           <p className="text-neutral-300 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
             Если у вас возникли вопросы или вы хотите обсудить индивидуальную стратегию, 
             вы всегда можете <span className="text-white font-bold">связаться со своим бизнес-партнером</span> напрямую.
           </p>

           <div className="flex flex-col md:flex-row items-center justify-center gap-6">
             <a 
               href="tel:+79370789717" 
               className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-neutral-200 transition-all text-lg shadow-xl shadow-white/5"
             >
               <Phone className="w-5 h-5" />
               +7 (937) 078-97-17
             </a>
             
             <div className="flex gap-4">
               <a 
                 href="https://t.me/+79370789717" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center gap-3 px-8 py-4 bg-[#229ED9] text-white rounded-full font-bold hover:brightness-110 transition-all border border-white/10"
               >
                 <Send className="w-5 h-5" />
                 Telegram
               </a>
               <a 
                 href="https://wa.me/79370789717" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:brightness-110 transition-all border border-white/10"
               >
                 <MessageCircle className="w-5 h-5" />
                 WhatsApp
               </a>
             </div>
           </div>
        </div>
      </section>

    </div>
  );
};
