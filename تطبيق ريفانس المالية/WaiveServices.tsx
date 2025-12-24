
import React, { useState, useRef, useEffect } from 'react';
import { Section } from './Shared';
import { ArrowLeft, Volume2, VolumeX, Clock } from 'lucide-react';
import WaiveRequestForm from './WaiveRequestForm';

interface WaiveContent {
  title: string;
  label: string;
  body: string;
  list: string[];
}

const waiveData: WaiveContent = {
  title: "الإعفاء بسبب العجز الكلي وعدم اللياقة الطبية للعمل",
  label: "من دراسة التقارير الطبية حتى استلام قرار الإعفاء الرسمي",
  body: "نساعدك في ترتيب ملف طلب الإعفاء بسبب العجز الكلي وعدم اللياقة الطبية للعمل، من خلال جمع التقارير الطبية المعتمدة، ومستندات إنهاء الخدمة أو ضعف القدرة الجسدية على العمل، ثم رفع طلب متكامل للجهة التمويلية وفق الضوابط واللوائح المعمول بها.",
  list: [
    "مراجعة تقارير اللجنة الطبية والتأكد من استيفائها للمعايير.",
    "جمع مستندات إنهاء الخدمة لعدم اللياقة الطبية بشكل واضح.",
    "صياغة خطاب طلب الإعفاء الكلي بشكل مهني ونظامي محكم.",
    "متابعة الطلب مع الجهات التمويلية والرقابية حتى صدور القرار."
  ]
};

// مكون العد التنازلي للمبادرة
const WaiverCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const targetDate = new Date("2026-01-05T00:00:00").getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full rounded-[32px] bg-[#22042C] p-6 sm:p-8 overflow-hidden shadow-2xl mb-8 border border-white/5">
      {/* نمط النقاط في الخلفية محاكاة للصورة */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
      
      <div className="relative z-10 flex flex-col items-center text-center">
        <h2 className="text-[14px] sm:text-[22px] font-extrabold text-gold mb-2 drop-shadow-md whitespace-nowrap">
          مبادرة ريفانس المالية لتقديم طلبات الإعفاء
        </h2>
        <p className="text-[12px] sm:text-[14px] text-gray-300 mb-8 opacity-90">
          للعملاء العاجزين طبياً بموجب تقارير معتمدة
        </p>

        {/* صناديق العداد */}
        <div className="flex justify-center gap-3 sm:gap-6 w-full max-w-[500px] mb-8" dir="rtl">
          {[
            { label: 'أيام', value: timeLeft.days },
            { label: 'ساعات', value: timeLeft.hours },
            { label: 'دقائق', value: timeLeft.minutes },
            { label: 'ثواني', value: timeLeft.seconds }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center flex-1">
              <div className={`w-full aspect-square max-w-[90px] rounded-[24px] flex items-center justify-center border ${idx === 3 ? 'border-gold shadow-[0_0_20px_rgba(199,169,105,0.2)]' : 'border-white/10'} bg-white/5 backdrop-blur-md mb-2`}>
                <span className={`text-[24px] sm:text-[36px] font-black ${idx === 3 ? 'text-gold' : 'text-white'} tabular-nums`}>
                  {String(item.value).padStart(2, '0')}
                </span>
              </div>
              <div className="bg-black/40 px-3 py-1 rounded-full border border-white/5">
                <span className="text-[10px] sm:text-[12px] text-gray-400 font-bold">{item.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* تذييل العداد */}
        <div className="bg-black/50 border border-white/10 rounded-full px-6 py-2.5 flex items-center gap-3">
          <Clock className="text-gold" size={18} />
          <span className="text-[12px] sm:text-[14px] text-white font-bold">
            نهاية فترة المبادرة: <span className="text-gold tracking-wider">05 يناير 2026</span>
          </span>
        </div>
      </div>
    </div>
  );
};

const WaiveServices: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <>
      <Section id="rf-waive">
        
        {/* قسم العداد التنازلي الجديد */}
        <WaiverCountdown />

        {/* Intro Video - Auto Play, No Controls except Sound Toggle */}
        <div className="relative w-full rounded-[24px] overflow-hidden mb-6 border border-gold/30 shadow-lg bg-black aspect-video group">
           <video
             ref={videoRef}
             src="https://j.top4top.io/m_3640bg4391.mp4"
             className="w-full h-full object-cover"
             autoPlay
             loop
             muted={isMuted}
             playsInline
           />
           {/* Custom Sound Button */}
           <button 
             onClick={toggleMute}
             className="absolute bottom-4 left-4 z-20 bg-black/40 backdrop-blur-md text-white p-2 rounded-full border border-white/20 hover:bg-gold hover:text-brand transition-all shadow-lg"
             aria-label={isMuted ? "Unmute" : "Mute"}
           >
             {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
           </button>
        </div>

        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#3B0E49] to-[#22042C] p-[18px] text-white shadow-[0_20px_45px_rgba(0,0,0,0.28)] mb-6">
          {/* Decorative Circle */}
          <div className="absolute -top-[90px] -left-[40px] w-[250px] h-[250px] rounded-full bg-[radial-gradient(circle_at_15%_0%,rgba(199,169,105,0.78),transparent_65%)] opacity-70 pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 bg-black/25 rounded-full px-3 py-1.5 text-[11px] mb-2 backdrop-blur-sm border border-white/10">
              <span className="w-[9px] h-[9px] rounded-full bg-gold shadow-[0_0_0_4px_rgba(199,169,105,0.28)] block" />
              <span>حلول إعفاء بسبب العجز الكلي وفق الأنظمة</span>
            </div>

            <h1 className="text-[20px] font-extrabold mb-1">خدمات الإعفاء بسبب العجز الكلي</h1>
            <p className="text-[13px] leading-relaxed opacity-90 mb-3 max-w-[780px]">
              نقدّم دعماً متكاملاً لطلبات الإعفاء من الالتزامات التمويلية في حالات العجز الكلي أو عدم اللياقة الطبية للعمل، مع تنظيم ملف الطلب القانوني والتواصل مع البنوك حتى صدور القرار.
            </p>

            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/35 backdrop-blur-md">إعفاء تمويلي للعجز الكلي</span>
              <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/35 backdrop-blur-md">معالجة عدم اللياقة الطبية</span>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="bg-white rounded-[22px] border border-gold/70 shadow-[0_18px_45px_rgba(0,0,0,0.08)] p-4 animate-in fade-in duration-300">
          <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
            <h2 className="text-[16px] font-extrabold text-brand leading-tight">{waiveData.title}</h2>
            <span className="text-[10px] px-2.5 py-1 rounded-full bg-[#FFF8EA] border border-gold/65 text-brand-soft font-bold">
              {waiveData.label}
            </span>
          </div>
          
          <p className="text-[13px] leading-7 text-brand mb-3">
            {waiveData.body}
          </p>

          <ul className="list-disc list-inside space-y-1 text-[12px] text-brand pr-2 mb-4 marker:text-gold">
            {waiveData.list.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mt-4">
            <div className="flex-1 min-w-[140px]">
              <button 
                onClick={() => setShowForm(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient text-brand font-bold text-[13px] py-2.5 px-4 shadow-md hover:scale-[1.02] active:scale-95 transition-transform"
              >
                <span>تقدّم بطلب إعفاء بسبب العجز</span>
                <ArrowLeft size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Target Audience */}
        <div className="mt-5 p-4 rounded-[20px] bg-white/90 border border-gold/55 shadow-sm">
          <h4 className="text-[13px] font-extrabold text-brand-soft mb-1.5">لمن صُممت هذه الخدمة؟</h4>
          <p className="text-[12px] text-muted leading-relaxed mb-2">
            لكل عميل متعثر ماليًا بسبب عجز كلي موثق بتقارير طبية رسمية، أو لمن تم إنهاء خدماته لعدم اللياقة الطبية، وذلك وفقاً للوائح البنك المركزي والسياسات المعتمدة.
          </p>
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-[#F5F0FF] border border-brand/10 text-[11px] text-brand-soft">عملاء العجز الكلي</span>
            <span className="px-2.5 py-1 rounded-full bg-[#F5F0FF] border border-brand/10 text-[11px] text-brand-soft">غير اللائقين طبياً للعمل</span>
            <span className="px-2.5 py-1 rounded-full bg-[#F5F0FF] border border-brand/10 text-[11px] text-brand-soft">أصحاب التقارير الطبية المعتمدة</span>
          </div>
        </div>

        <div className="mt-6 pt-3 border-t border-gold/40 text-[11px] text-muted text-center leading-relaxed">
          * لا تضمن ريفانس نتيجة الإعفاء، لكنها تضمن تنظيم الطلب ومتابعته وفق أفضل الممارسات النظامية، وبحسب ما تقرره الجهات التمويلية المختصة بناءً على حالة العجز.
        </div>
      </Section>

      {/* Render Form Overlay */}
      {showForm && <WaiveRequestForm onClose={() => setShowForm(false)} />}
    </>
  );
};

export default WaiveServices;
