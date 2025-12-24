
import React, { useState, useEffect, useCallback } from 'react';
import { Section, SectionHeader, Button } from './Shared';
import { ServiceItem } from '../types';
import { X, ArrowLeft, ArrowRight, ChevronRight, ChevronLeft, Sparkles, Loader2, Zap, ShieldCheck, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { GoogleGenAI } from "@google/genai";

// إضافة روابط الصور للخدمات
interface ExtendedServiceItem extends ServiceItem {
  imageUrl: string;
}

const SERVICES_DETAILS: Record<string, {
  tags: string;
  benefits: string[];
  whyNow: string;
}> = {
  finance: {
    tags: "تمويل • جدولة • سيولة",
    benefits: ["تغطية الاحتياجات العاجلة", "تحسين التدفق النقدي", "دمج المديونيات في قسط واحد"],
    whyNow: "مع تغير نسب الفائدة، اختيار المنتج التمويلي الصحيح الآن يوفر عليك آلاف الريالات مستقبلاً."
  },
  legal: {
    tags: "حقوق • تنفيذ • اعتراض",
    benefits: ["حماية الحقوق المالية", "رفع إيقاف الخدمات نظامياً", "تمثيل قانوني محترف"],
    whyNow: "الأنظمة العدلية في المملكة تتطور بسرعة، والاعتراض الصحيح في الوقت المناسب يحميك من التبعات القانونية."
  },
  banking: {
    tags: "حسابات • تقنية مالية • تنظيم",
    benefits: ["معالجة الحسابات المجمدة", "تحديث بيانات KYC", "حلول نقاط البيع المتقدمة"],
    whyNow: "التحول الرقمي المصرفي يتطلب بقاء بياناتك محدثة لضمان استمرارية أعمالك دون عوائق."
  },
  realestate: {
    tags: "توثيق • تقييم • وساطة",
    benefits: ["تأمين الاستثمار العقاري", "توثيق ملكية الصكوك", "تقارير تقييم معتمدة"],
    whyNow: "سوق العقار السعودي يمر بمرحلة نمو ذهبية؛ التوثيق الصحيح هو الضمان الوحيد لاستثمارك."
  },
  zakat: {
    tags: "امتثال • ضريبة • إقرارات",
    benefits: ["تجنب الغرامات المالية", "الامتثال الضريبي الكامل", "تقديم اعتراضات فنية محكمة"],
    whyNow: "هيئة الزكاة والضريبة والجمارك تشدد على الالتزام؛ الفحص الدوري يحميك من المفاجآت المالية."
  },
  credit: {
    tags: "سمة • ملاءة • تحليل ائتماني",
    benefits: ["رفع التقييم الائتماني", "تصحيح سجل سمة", "تأهيل للحصول على تمويل"],
    whyNow: "درجة الائتمان (Score) هي هويتك المالية الجديدة؛ كلما كانت أعلى، كانت شروط التمويل أفضل."
  },
  consulting: {
    tags: "تخطيط • هيكلة • إرشاد",
    benefits: ["بناء ميزانية مستدامة", "إدارة الديون بذكاء", "توصيات استثمارية مدروسة"],
    whyNow: "الاستشارة المالية ليست ترفاً، بل هي خارطة الطريق لتجنب التعثر وتحقيق الأهداف المالية."
  }
};

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ExtendedServiceItem | null>(null);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { t, direction } = useLanguage();

  const services: ExtendedServiceItem[] = [
    { 
      id: 'finance', 
      name: t('srv_finance'), 
      description: t('srv_finance_desc'), 
      tags: "تمويل • جدولة", 
      link: "#/service/finance",
      imageUrl: "https://images.unsplash.com/photo-1611974714851-eb605161882b?q=80&w=800&auto=format&fit=crop"
    },
    { 
      id: 'legal', 
      name: t('srv_legal'), 
      description: t('srv_legal_desc'), 
      tags: "دعاوى • تنفيذ", 
      link: "#/service/legal",
      imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop"
    },
    { 
      id: 'banking', 
      name: t('srv_banking'), 
      description: t('srv_banking_desc'), 
      tags: "حسابات • نقاط بيع", 
      link: "#/service/banking",
      imageUrl: "https://images.unsplash.com/photo-1541354346258-50d48d47ad0d?q=80&w=800&auto=format&fit=crop"
    },
    { 
      id: 'realestate', 
      name: t('srv_realestate'), 
      description: t('srv_realestate_desc'), 
      tags: "عقود • صكوك", 
      link: "#/service/realestate",
      imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop"
    },
    { 
      id: 'zakat', 
      name: t('srv_zakat'), 
      description: t('srv_zakat_desc'), 
      tags: "إقرارات • تسجيل", 
      link: "#/service/zakat",
      imageUrl: "https://images.unsplash.com/photo-1554224155-11ee029318a6?q=80&w=800&auto=format&fit=crop"
    },
    { 
      id: 'credit', 
      name: t('srv_credit'), 
      description: t('srv_credit_desc'), 
      tags: "سجل ائتماني", 
      link: "#/service/credit",
      imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=800&auto=format&fit=crop"
    },
    { 
      id: 'consulting', 
      name: t('srv_consult'), 
      description: t('srv_consult_desc'), 
      tags: "استشارات", 
      link: "#/service/consulting",
      imageUrl: "https://images.unsplash.com/photo-1454165833767-02a6ed8a687a?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const fetchAiInsight = async (serviceName: string) => {
    setIsLoadingInsight(true);
    setAiInsight('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `قدم نصيحة مالية موجزة جداً (لا تتجاوز 25 كلمة) لمواطن سعودي يبحث عن خدمة "${serviceName}" في منصة ريفانس المالية، ركز على الفائدة المحققة في ظل الأنظمة الحالية.`;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      setAiInsight(response.text || '');
    } catch (error) {
      console.error("AI Insight Error:", error);
      setAiInsight("احصل على استشارة مخصصة الآن لتحسين وضعك المالي.");
    } finally {
      setIsLoadingInsight(false);
    }
  };

  const handleServiceClick = (service: ExtendedServiceItem) => {
    setSelectedService(service);
    fetchAiInsight(service.name);
  };

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % services.length);
  }, [services.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);
  }, [services.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  const detail = selectedService ? SERVICES_DETAILS[selectedService.id] : null;

  return (
    <>
      <Section id="rf-main-services" className="relative overflow-hidden py-10">
        <SectionHeader 
          title={t('services_title')} 
          subtitle="اكتشف حلولنا المالية المتكاملة المصممة لخدمتك"
        />

        <div 
          className="relative w-full h-[320px] mt-6 group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {services.map((service, index) => {
              const isCenter = index === activeIndex;
              const isPrev = index === (activeIndex - 1 + services.length) % services.length;
              const isNext = index === (activeIndex + 1) % services.length;
              
              let positionClass = "opacity-0 scale-75 translate-x-0 pointer-events-none";
              if (isCenter) positionClass = "opacity-100 scale-100 z-30 translate-x-0 shadow-2xl";
              if (isPrev) positionClass = `opacity-40 scale-90 z-20 ${direction === 'rtl' ? 'translate-x-[60%] sm:translate-x-[40%]' : '-translate-x-[60%] sm:-translate-x-[40%] pointer-events-none'}`;
              if (isNext) positionClass = `opacity-40 scale-90 z-20 ${direction === 'rtl' ? '-translate-x-[60%] sm:translate-x-[40%]' : 'translate-x-[60%] sm:translate-x-[40%]'}`;

              return (
                <div 
                  key={index}
                  onClick={() => isCenter ? handleServiceClick(service) : setActiveIndex(index)}
                  className={`absolute w-full max-w-[290px] h-[260px] transition-all duration-700 ease-out cursor-pointer ${positionClass}`}
                >
                  <div className={`w-full h-full rounded-[28px] border-2 ${isCenter ? 'border-gold shadow-gold/40' : 'border-gold/20'} overflow-hidden relative group/card`}>
                    
                    <img 
                      src={service.imageUrl} 
                      alt={service.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />

                    <div className="relative h-full p-6 flex flex-col justify-between z-10">
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="text-[10px] font-bold text-white bg-gold/90 px-2.5 py-1 rounded-full border border-white/20 backdrop-blur-sm">
                            {service.tags}
                          </span>
                          {isCenter && <Sparkles size={16} className="text-gold animate-pulse" />}
                        </div>
                        <h3 className={`text-[17px] font-extrabold text-white mb-2 transition-transform duration-500 drop-shadow-md ${isCenter ? 'translate-y-0' : 'translate-y-2'}`}>
                          {service.name}
                        </h3>
                        <p className={`text-[12px] text-gray-200 leading-relaxed line-clamp-3 transition-opacity duration-700 ${isCenter ? 'opacity-100' : 'opacity-40'}`}>
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-auto">
                        <button className={`flex items-center gap-2 text-[11px] font-bold text-gold hover:text-white transition-all ${isCenter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                          {t('know_more')}
                          {direction === 'rtl' ? <ArrowLeft size={12} /> : <ArrowRight size={12} />}
                        </button>
                      </div>
                    </div>

                    <div className="absolute bottom-0 right-0 w-full h-1 bg-white/10 overflow-hidden z-20">
                       <div className={`h-full bg-gold transition-all ease-linear ${isCenter && !isPaused ? 'w-full duration-[5000ms]' : 'w-0 duration-0'}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button onClick={(e) => { e.stopPropagation(); prevSlide(); }} className="absolute top-1/2 -right-2 sm:right-4 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-brand/80 backdrop-blur-md border border-gold/30 flex items-center justify-center text-brand dark:text-gold shadow-lg z-40 hover:bg-gold hover:text-brand transition-all active:scale-90">
            {direction === 'rtl' ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
          </button>
          <button onClick={(e) => { e.stopPropagation(); nextSlide(); }} className="absolute top-1/2 -left-2 sm:left-4 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-brand/80 backdrop-blur-md border border-gold/30 flex items-center justify-center text-brand dark:text-gold shadow-lg z-40 hover:bg-gold hover:text-brand transition-all active:scale-90">
            {direction === 'rtl' ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-4 z-20 relative">
          {services.map((_, i) => (
            <button key={i} onClick={() => setActiveIndex(i)} className={`transition-all duration-500 rounded-full ${activeIndex === i ? 'w-8 h-1.5 bg-gold' : 'w-1.5 h-1.5 bg-gold/30'}`} />
          ))}
        </div>
      </Section>

      {selectedService && detail && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-brand/60 backdrop-blur-sm" onClick={() => setSelectedService(null)} />
           <div className="relative w-full max-w-[420px] bg-white dark:bg-[#1a0b25] rounded-[32px] border border-gold/50 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh] custom-scrollbar">
              
              <button onClick={() => setSelectedService(null)} className={`absolute top-5 ${direction === 'rtl' ? 'left-5' : 'right-5'} w-10 h-10 rounded-full bg-gray-50 dark:bg-white/10 text-muted flex items-center justify-center hover:bg-gray-100 transition-colors z-10`}>
                <X size={20} />
              </button>

              <div className="pt-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                     <Target size={24} />
                  </div>
                  <div>
                    <h3 className="text-[22px] font-extrabold text-brand dark:text-white leading-tight">{selectedService.name}</h3>
                    <div className="text-[10px] font-bold text-gold/80 tracking-wider uppercase mt-0.5">{detail.tags}</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-[#FFFBF2] dark:bg-gold/5 p-4 rounded-2xl border border-gold/20">
                    <h4 className="text-[12px] font-bold text-brand dark:text-gold mb-2 flex items-center gap-2">
                       <ShieldCheck size={14} /> مزايا الخدمة:
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {detail.benefits.map((b, i) => (
                        <div key={i} className="flex items-start gap-2 text-[12px] text-muted dark:text-gray-300">
                           <div className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0"></div>
                           <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative p-5 rounded-2xl bg-brand text-white overflow-hidden group">
                     <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gold/10 to-transparent pointer-events-none" />
                     <div className="flex items-center gap-2 mb-3">
                        <Sparkles size={16} className="text-gold" />
                        <span className="text-[11px] font-bold text-gold tracking-widest uppercase">رؤية ريفانس الذكية</span>
                     </div>
                     
                     {isLoadingInsight ? (
                       <div className="flex items-center gap-3 py-2">
                          <Loader2 size={16} className="text-gold animate-spin" />
                          <div className="h-4 bg-white/10 rounded w-full animate-pulse" />
                       </div>
                     ) : (
                       <p className="text-[13px] leading-7 text-gray-200 italic font-medium">
                         "{aiInsight}"
                       </p>
                     )}
                  </div>

                  <div>
                    <h4 className="text-[13px] font-extrabold text-brand dark:text-white mb-2">لماذا الآن؟</h4>
                    <p className="text-[12px] text-muted dark:text-gray-400 leading-relaxed bg-gray-50 dark:bg-white/5 p-3 rounded-xl">
                      {detail.whyNow}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a href={selectedService.link} onClick={() => setSelectedService(null)} className="block">
                  <Button className="w-full h-14 text-[14px] gap-3 !justify-between px-8 shadow-xl hover:shadow-gold/20 transition-all">
                    <div className="flex items-center gap-2">
                      <Zap size={18} fill="currentColor" />
                      <span>{t('goto_service')}</span>
                    </div>
                    {direction === 'rtl' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
                  </Button>
                </a>
              </div>
           </div>
        </div>
      )}
    </>
  );
};

export default Services;
