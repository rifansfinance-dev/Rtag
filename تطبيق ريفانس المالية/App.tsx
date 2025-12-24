
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import FinanceServices from './components/FinanceServices';
import Calculator from './components/Calculator';
import AiAssistant from './components/AiAssistant';
import Performance from './components/Performance';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WaiveServices from './components/WaiveServices';
import Partners from './components/Partners';
import BackToTop from './components/BackToTop';
import { Section, SectionHeader, Card, Button, StripContainer } from './components/Shared';
import { Check, Scale, MessageCircle, Lock, Monitor, FileText, Bell, ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext';
import { Terms, Privacy, Complaints, Contact, AboutPage, GoalPage, VisionPage, MessagePage, MissionPage, ServicesPage, ToolsPage } from './components/StaticPages';
import { ServiceDetailPage } from './components/ServiceDetailPage';

// Sub-components for long text sections
const IntroSection = () => {
  const { t, direction } = useLanguage();
  return (
    <Section id="intro">
      <Card className="!py-4">
        <p className={`${direction === 'rtl' ? 'text-right' : 'text-left'} m-0 text-muted dark:text-gray-300 leading-7 transition-colors`}>
          {t('intro_text')}
        </p>
      </Card>
    </Section>
  );
};

const StorySection = () => {
  const { t, direction } = useLanguage();
  return (
    <Section id="story">
      <Card className="bg-story-gradient dark:bg-none dark:bg-[#1a0520] border-gold/90 shadow-xl">
        <h2 className={`text-[18px] font-extrabold text-brand dark:text-gold mb-2 ${direction === 'rtl' ? 'text-right' : 'text-left'} transition-colors`}>{t('story_title')}</h2>
        <div className={`space-y-3 text-[12px] leading-7 text-muted dark:text-gray-300 ${direction === 'rtl' ? 'text-right' : 'text-left'} transition-colors`}>
          <p>{t('story_p1')}</p>
          <p>{t('story_p2')}</p>
          <p>{t('story_p3')}</p>
        </div>
      </Card>
    </Section>
  );
};

const WhySection = () => {
  const { t } = useLanguage();
  return (
    <Section id="why-rv">
      <Card>
        <SectionHeader 
          eyebrow={t('why_eyebrow')} 
          title={t('why_title')} 
          subtitle={t('why_subtitle')}
        />
        <div className="grid grid-cols-1 gap-2.5">
          {[
            { icon: <Check size={14} />, title: t('why_1_title'), text: t('why_1_text') },
            { icon: <Scale size={14} />, title: t('why_2_title'), text: t('why_2_text') },
            { icon: <MessageCircle size={14} />, title: t('why_3_title'), text: t('why_3_text') },
            { icon: <Lock size={14} />, title: t('why_4_title'), text: t('why_4_text') }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="w-[26px] h-[26px] rounded-full bg-gradient-to-br from-white to-[#F6F0E4] border border-gold/70 flex items-center justify-center text-gold shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-0.5 transition-colors">{item.title}</div>
                <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
};

const HowItWorksSection = () => {
  const { t, direction } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const steps = [
    { 
      title: t('step_1_title'), 
      text: t('step_1_text'),
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600",
      step: "01"
    },
    { 
      title: t('step_2_title'), 
      text: t('step_2_text'),
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
      step: "02"
    },
    { 
      title: t('step_3_title'), 
      text: t('step_3_text'),
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
      step: "03"
    },
    { 
      title: t('step_4_title'), 
      text: t('step_4_text'),
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600",
      step: "04"
    },
  ];

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % steps.length);
  }, [steps.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length);
  }, [steps.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  return (
    <Section id="how-it-works" className="relative">
      <SectionHeader 
        eyebrow={t('how_eyebrow')} 
        title={t('how_title')} 
        subtitle={t('how_subtitle')}
      />
      
      <div 
        className="relative w-full h-[400px] rounded-[28px] overflow-hidden shadow-2xl group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slides Container */}
        <div 
          className="flex h-full w-full transition-transform duration-1000 cubic-bezier(0.4, 0, 0.2, 1)"
          style={{ transform: `translateX(${direction === 'rtl' ? activeIndex * 100 : -activeIndex * 100}%)` }}
        >
          {steps.map((step, i) => (
            <div key={i} className="min-w-full h-full relative">
              {/* Background Image with Parallax-like effect */}
              <img 
                src={step.image} 
                alt={step.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[5000ms] ease-linear"
                style={{ transform: activeIndex === i ? 'scale(1.15)' : 'scale(1)' }}
              />
              
              {/* Dynamic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/60 to-transparent opacity-90 transition-opacity duration-500"></div>
              
              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                {/* Step Counter Badge */}
                <div className="absolute top-6 left-6 w-14 h-14 rounded-2xl border border-white/30 flex items-center justify-center backdrop-blur-xl bg-white/10 shadow-xl transform transition-transform duration-700 hover:rotate-12">
                  <span className="text-[22px] font-black text-gold drop-shadow-md">{step.step}</span>
                </div>

                <div className={`transform transition-all duration-700 ${activeIndex === i ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <div className="inline-block px-3 py-1 rounded-full bg-gold/20 border border-gold/30 text-gold text-[10px] font-bold mb-3 tracking-widest uppercase">
                    {t('how_eyebrow')}
                  </div>
                  <h3 className="text-[24px] font-extrabold mb-3 leading-tight text-white drop-shadow-sm">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-gray-200 leading-7 opacity-90 max-w-[400px]">
                    {step.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows (Hidden on mobile by default, shown on hover) */}
        <button 
          onClick={prevSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-gold hover:text-brand z-20"
        >
          {direction === 'rtl' ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
        </button>
        <button 
          onClick={nextSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-gold hover:text-brand z-20"
        >
          {direction === 'rtl' ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
        </button>

        {/* Progress Bar Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className="group relative h-1.5 transition-all duration-500 rounded-full overflow-hidden bg-white/20"
              style={{ width: activeIndex === i ? '40px' : '12px' }}
            >
              <div 
                className={`h-full bg-gold transition-all duration-[4500ms] ease-linear ${activeIndex === i && !isPaused ? 'w-full' : 'w-0'}`}
              />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
};

const AudienceSection = () => {
  const { t } = useLanguage();
  return (
    <Section id="audience">
      <Card>
        <SectionHeader 
          eyebrow={t('aud_eyebrow')} 
          title={t('aud_title')} 
          subtitle={t('aud_subtitle')}
        />
        <StripContainer>
          {[
            { tag: t('aud_1_tag'), title: t('aud_1_title'), text: t('aud_1_text') },
            { tag: t('aud_2_tag'), title: t('aud_2_title'), text: t('aud_2_text') },
            { tag: t('aud_3_tag'), title: t('aud_3_title'), text: t('aud_3_text') },
          ].map((item, i) => (
            <div key={i} className="min-w-[210px] bg-white dark:bg-[#12031a] rounded-[18px] border border-gold/70 dark:border-white/10 p-3 shadow-sm snap-center transition-colors">
              <div className="text-[11px] text-gold mb-1">{item.tag}</div>
              <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-1 transition-colors">{item.title}</div>
              <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
            </div>
          ))}
        </StripContainer>
      </Card>
    </Section>
  );
};

const CTASection = () => {
  const { t } = useLanguage();
  return (
    <Section id="cta-block">
      <Card className="bg-gradient-to-br from-[#FFFDF5] to-[#F6ECD4] dark:from-[#1a0b25] dark:to-[#0f0216] border-gold/90 shadow-xl">
        <div className="flex flex-col gap-2.5">
          <div>
            <div className="text-[14px] font-extrabold text-brand dark:text-gold transition-colors">{t('cta_title')}</div>
            <div className="text-[12px] text-muted dark:text-gray-300 mt-1 transition-colors">{t('cta_text')}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="https://wa.me/966125911227" target="_blank" rel="noopener noreferrer">
              <Button>{t('cta_whatsapp')}</Button>
            </a>
            <a href="#/services" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost">{t('cta_all_services')}</Button>
            </a>
          </div>
        </div>
      </Card>
    </Section>
  );
};

const PlatformSection = () => {
  const { t } = useLanguage();
  return (
    <Section id="platform">
      <Card>
        <SectionHeader 
          eyebrow={t('plat_eyebrow')} 
          title={t('plat_title')} 
          subtitle={t('plat_subtitle')}
        />
        <div className="grid grid-cols-1 gap-2">
          {[
            { icon: <FileText size={16} />, title: t('plat_1_title'), text: t('plat_1_text') },
            { icon: <Monitor size={16} />, title: t('plat_2_title'), text: t('plat_2_text') },
            { icon: <Bell size={16} />, title: t('plat_3_title'), text: t('plat_3_text') },
          ].map((item, i) => (
            <div key={i} className="rounded-[14px] bg-white dark:bg-[#12031a] border border-gold/50 dark:border-white/10 p-2.5 flex items-start gap-2 transition-colors">
              <div className="text-gold pt-0.5">{item.icon}</div>
              <div>
                <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-0.5 transition-colors">{item.title}</div>
                <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
};

const TimelineSection = () => {
  const { t, direction } = useLanguage();
  return (
    <Section id="timeline">
      <Card>
        <SectionHeader eyebrow={t('time_eyebrow')} title={t('time_title')} />
        <div className={`relative flex flex-col gap-2 ${direction === 'rtl' ? 'pr-2' : 'pl-2'}`}>
          {/* Vertical Line */}
          <div className={`absolute top-1 ${direction === 'rtl' ? 'right-[11px]' : 'left-[11px]'} w-[2px] h-full bg-gold/50`} />
          
          {[
            { title: t('time_1_title'), text: t('time_1_text') },
            { title: t('time_2_title'), text: t('time_2_text') },
            { title: t('time_3_title'), text: t('time_3_text') },
            { title: t('time_4_title'), text: t('time_4_text') },
          ].map((item, i) => (
            <div key={i} className={`relative ${direction === 'rtl' ? 'pr-6' : 'pl-6'}`}>
              <div className={`w-[10px] h-[10px] rounded-full bg-gold absolute ${direction === 'rtl' ? 'right-[7px]' : 'left-[7px]'} top-[5px] shadow-[0_0_0_4px_rgba(199,169,105,0.25)] z-10`} />
              <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-0.5 transition-colors">{item.title}</div>
              <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
};

const LandingPage: React.FC = () => (
  <>
    <Header />
    <Hero />
    <div className="relative -mt-10 z-10">
      <IntroSection />
      <About />
      <StorySection />
      <WhySection />
      <Performance />
      <HowItWorksSection />
      <Services />
      <FinanceServices />
      <Calculator />
      <AiAssistant />
      <AudienceSection />
      <WaiveServices />
      <FAQ />
      <CTASection />
      <PlatformSection />
      <TimelineSection />
      <Partners />
      <Footer />
    </div>
    <BackToTop />
  </>
);

const WaiveLandingPage: React.FC = () => (
  <>
    <Header />
    <Hero />
    <div className="relative -mt-10 z-10">
      <IntroSection />
      <About />
      <StorySection />
      <WhySection />
      <Performance />
      <HowItWorksSection />
      <WaiveServices />
      <FAQ />
      <TimelineSection />
      <Partners />
      <Footer />
    </div>
    <BackToTop />
  </>
);

const App: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const getComponent = () => {
    if (route.startsWith('#/service/')) {
      const fullType = route.replace('#/service/', '');
      const [type, subType] = fullType.split('/');
      return <ServiceDetailPage type={type} subType={subType} />;
    }

    switch(route) {
      case '#/services': return <ServicesPage />;
      case '#/terms': return <Terms />;
      case '#/privacy': return <Privacy />;
      case '#/complaints': return <Complaints />;
      case '#/contact': return <Contact />;
      case '#/about': return <AboutPage />;
      case '#/goal': return <GoalPage />;
      case '#/vision': return <VisionPage />;
      case '#/message': return <MessagePage />;
      case '#/mission': return <MissionPage />;
      case '#/waive-landing': return <WaiveLandingPage />;
      case '#/tools': return <ToolsPage />;
      default: return <LandingPage />;
    }
  };

  return (
    <main className="w-full max-w-full overflow-x-hidden mx-auto min-h-screen bg-page dark:bg-[#06010a] transition-colors duration-300">
      {getComponent()}
    </main>
  );
};

export default App;
