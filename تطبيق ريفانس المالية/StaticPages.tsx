
import React, { useEffect } from 'react';
import { 
  ArrowRight, Phone, Mail, MapPin, Send, ShieldCheck, FileText, 
  AlertCircle, ArrowLeft, Home, Banknote, Scale, Building2, 
  Receipt, BarChart3, MessageSquare, Briefcase, ChevronLeft, RefreshCw 
} from 'lucide-react';
import { Button, Card, SectionHeader } from './Shared';
import Footer from './Footer';
import Calculator from './Calculator';
import AiAssistant from './AiAssistant';
import Logo from './Logo';

// Layout Wrapper
export const PageLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflowX = 'hidden';
    document.body.style.position = 'relative';
  }, []);

  const handleGoHome = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F5F4FA] dark:bg-[#06010a] flex flex-col transition-colors duration-300 w-full overflow-x-hidden">
      {/* Header */}
      <div className="bg-white dark:bg-[#12031a] border-b border-gold/20 p-4 sticky top-0 z-50 shadow-sm w-full">
        <div className="max-w-[520px] mx-auto flex justify-between items-center px-2">
          <button 
            onClick={handleGoHome}
            className="flex items-center gap-2 text-[12px] font-bold text-brand dark:text-gold hover:text-gold transition-colors"
          >
            <ArrowRight size={18} />
            العودة للرئيسية
          </button>
          <Logo className="h-7" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 w-full max-w-[520px] mx-auto p-4 py-8 overflow-x-hidden">
        <h1 className="text-[22px] font-extrabold text-brand dark:text-white mb-6 border-r-4 border-gold pr-3 leading-tight">
          {title}
        </h1>
        <div className="w-full">
          {children}
        </div>
      </div>

      <Footer />
    </div>
  );
};

// Main Services Directory Page
export const ServicesPage: React.FC = () => {
  const allServices = [
    { id: 'finance', name: 'الخدمات التمويلية', desc: 'حلول تمويلية مبتكرة للأفراد والمنشآت.', icon: <Banknote className="text-gold" size={24} /> },
    { id: 'debt_solutions', name: 'حلول المديونيات', desc: 'جدولة الديون، توحيد الالتزامات، ومعالجة التعثرات.', icon: <RefreshCw className="text-gold" size={24} /> },
    { id: 'banking', name: 'الخدمات المصرفية', desc: 'تنظيم الحسابات والتعاملات البنكية الرقمية.', icon: <Building2 className="text-gold" size={24} /> },
    { id: 'legal', name: 'الخدمات القضائية والعدلية', desc: 'تمثيل قانوني ومعالجة طلبات التنفيذ.', icon: <Scale className="text-gold" size={24} /> },
    { id: 'realestate', name: 'الخدمات العقارية', desc: 'تقييم، توثيق، ووساطة عقارية احترافية.', icon: <Home className="text-gold" size={24} /> },
    { id: 'credit', name: 'الخدمات الائتمانية', desc: 'تصحيح السجل الائتماني وتحسين تقييم سمة.', icon: <BarChart3 className="text-gold" size={24} /> },
    { id: 'consulting', name: 'الخدمات الاستشارية', desc: 'استشارات مالية وائتمانية لإدارة الديون.', icon: <MessageSquare className="text-gold" size={24} /> },
    { id: 'zakat', name: 'الخدمات الزكوية والضريبية', desc: 'الامتثال الضريبي وإعداد الإقرارات للمنشآت.', icon: <Receipt className="text-gold" size={24} /> },
  ];

  return (
    <PageLayout title="دليل الخدمات">
      <div className="grid grid-cols-1 gap-4">
        {allServices.map((service) => (
          <a 
            key={service.id} 
            href={`#/service/${service.id}`}
            className="group block bg-white dark:bg-[#1a0b25] p-5 rounded-[24px] border border-gold/20 shadow-sm hover:border-gold hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-[15px] font-extrabold text-brand dark:text-white group-hover:text-gold transition-colors">{service.name}</h3>
                <p className="text-[12px] text-muted dark:text-gray-400 mt-1">{service.desc}</p>
              </div>
              <ChevronLeft size={18} className="text-gold opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0" />
            </div>
          </a>
        ))}
      </div>
      
      <div className="mt-8 p-6 bg-brand rounded-[24px] text-center text-white relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-gold/5 pointer-events-none" />
         <h4 className="text-[16px] font-extrabold text-gold mb-2">هل تحتاج لمساعدة في اختيار الخدمة؟</h4>
         <p className="text-[12px] opacity-80 mb-4 px-4">مستشارنا الذكي متاح على مدار الساعة للإجابة على استفساراتك.</p>
         <a href="#/tools">
           <Button className="w-full h-11 bg-white text-brand hover:bg-gold transition-colors">تحدث مع المساعد الذكي</Button>
         </a>
      </div>
    </PageLayout>
  );
};

export const ToolsPage: React.FC = () => (
  <PageLayout title="أدوات ريفانس الذكية">
    <div className="space-y-10">
      <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-5 border border-gold/30 shadow-sm">
        <Calculator />
      </div>
      <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-5 border border-gold/30 shadow-sm">
        <AiAssistant />
      </div>
    </div>
  </PageLayout>
);

export const Terms: React.FC = () => (
  <PageLayout title="الشروط والأحكام">
    <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-6 border border-gold/30 shadow-sm">
      <div className="space-y-6 text-[13px] leading-7 text-muted dark:text-gray-300 text-justify">
        <p>أهلاً بك في منصة ريفانس المالية. يرجى قراءة الشروط والأحكام التالية بعناية قبل استخدام خدماتنا.</p>
        <div>
          <h3 className="font-bold text-brand dark:text-gold mb-2">1. قبول الشروط</h3>
          <p>بمجرد استخدامك للمنصة أو طلب أي من خدماتنا، فإنك توافق على الالتزام بهذه الشروط وجميع القوانين واللوائح المعمول بها في المملكة العربية السعودية.</p>
        </div>
      </div>
    </div>
  </PageLayout>
);

export const Privacy: React.FC = () => (
  <PageLayout title="سياسة الخصوصية">
    <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-6 border border-gold/30 shadow-sm">
      <div className="space-y-6 text-[13px] leading-7 text-muted dark:text-gray-300 text-justify">
        <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg border border-green-100 mb-4">
          <ShieldCheck size={20} />
          <span className="font-bold">نلتزم بأعلى معايير حماية البيانات وفق أنظمة الأمن السيبراني السعودية.</span>
        </div>
        <p>تستخدم بياناتك حصراً لغرض دراسة أهليتك التمويلية والتواصل مع الجهات التمويلية نيابة عنك.</p>
      </div>
    </div>
  </PageLayout>
);

export const Complaints: React.FC = () => (
  <PageLayout title="الشكاوي والاقتراحات">
    <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-6 border border-gold/30 shadow-sm">
      <div className="space-y-4">
        <p className="text-[13px] text-muted dark:text-gray-300 leading-7">
          نحرص دائماً على رضاكم. سيتم التعامل مع طلبك بكل جدية وسرية.
        </p>
        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-gray-50 dark:bg-white/5 p-4 rounded-[14px] border border-gray-100 dark:border-white/10">
            <Mail className="text-gold" size={20} />
            <div className="text-[13px] font-bold text-brand dark:text-white">complaints@rifanss.com</div>
          </div>
        </div>
      </div>
    </div>
  </PageLayout>
);

export const Contact: React.FC = () => (
  <PageLayout title="اتصل بنا">
     <div className="grid grid-cols-1 gap-4">
        <a href="tel:966125911227" className="bg-white dark:bg-[#1a0b25] p-6 rounded-[24px] border border-gold/20 shadow-sm flex flex-col items-center gap-3">
           <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
              <Phone size={24} />
           </div>
           <div className="text-[14px] font-bold text-brand dark:text-white">012 591 1227</div>
        </a>
     </div>
  </PageLayout>
);

export const AboutPage: React.FC = () => (
  <PageLayout title="من نحن">
    <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-6 border border-gold/30 shadow-sm">
      <p className="text-[13px] leading-7 text-muted dark:text-gray-300">ريفانس المالية منصة إلكترونية رائدة تقدّم خدمات مالية رقمية واستشارية.</p>
    </div>
  </PageLayout>
);

export const GoalPage: React.FC = () => (
  <PageLayout title="هدفنا">
    <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-6 border border-gold/30 shadow-sm">
      <p className="text-[13px] leading-7 text-muted dark:text-gray-300">إحداث فرق ملموس في حياة عملائنا من خلال حلول مالية واقعية.</p>
    </div>
  </PageLayout>
);

export const VisionPage: React.FC = () => (
  <PageLayout title="رؤيتنا">
    <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-6 border border-gold/30 shadow-sm">
      <p className="text-[13px] leading-7 text-muted dark:text-gray-300">أن نصبح العلامة التجارية الأبرز في مجال الحلول التمويلية.</p>
    </div>
  </PageLayout>
);

export const MessagePage: React.FC = () => (
  <PageLayout title="رسالتنا">
    <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-6 border border-gold/30 shadow-sm">
      <p className="text-[13px] leading-7 text-muted dark:text-gray-300">تمكين الأفراد من مواجهة تحدياتهم المالية بثقة.</p>
    </div>
  </PageLayout>
);

export const MissionPage: React.FC = () => (
  <PageLayout title="مهمتنا">
    <div className="bg-white dark:bg-[#1a0b25] rounded-[24px] p-6 border border-gold/30 shadow-sm">
      <p className="text-[13px] leading-7 text-muted dark:text-gray-300">توفير حلول تمويلية مبتكرة لكل عميل بشكل فردي.</p>
    </div>
  </PageLayout>
);
