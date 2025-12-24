
import React, { useEffect, useState } from 'react';
import { PageLayout } from './StaticPages';
import { SectionHeader, Button, Card } from './Shared';
import { ApiService } from '../services/api';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Send, ShieldCheck, Sparkles, 
  Banknote, Scale, Building2, Home, Receipt, BarChart3, MessageSquare,
  Zap, Clock, Wallet, FileText, BadgeCheck, RefreshCw, Layers, AlertCircle, PhoneCall
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface SubService {
  id: string;
  name: string;
  description: string;
  features: string[];
}

interface ServiceData {
  title: string;
  icon: React.ReactNode;
  intro: string;
  subServices: SubService[];
}

const SERVICES_CONTENT: Record<string, ServiceData> = {
  finance: {
    title: "الخدمات التمويلية",
    icon: <Banknote className="text-gold" size={32} />,
    intro: "نقدم منظومة متكاملة من الحلول التمويلية المبتكرة التي تلبي تطلعاتك المالية، مع التركيز على الملاءمة والالتزام بالضوابط الشرعية والنظامية للبنك المركزي السعودي.",
    subServices: [
      { id: "personal", name: "التمويل الشخصي", description: "سيولة نقدية فورية لتغطية احتياجاتك الاستهلاكية بمرونة عالية وفترات سداد ميسرة.", features: ["بدون تحويل راتب", "هامش ربح منافس", "موافقة سريعة"] },
      { id: "realestate", name: "التمويل العقاري", description: "تملك عقارك الآن عبر حلول تمويلية مدعومة وغير مدعومة تناسب دخلك والتزاماتك.", features: ["شراء وحدات جاهزة", "رهن عقاري", "بناء ذاتي"] },
      { id: "auto", name: "التمويل التأجيري", description: "امتلك سيارتك بنظام التأجير المنتهي بالتمليك بأقساط شهرية تتناسب مع ميزانيتك.", features: ["بدون دفعة أولى", "تأمين شامل", "موافقة فورية"] },
      { id: "sme", name: "تمويل المنشآت", description: "دعم مالي مخصص لنمو وتوسع الشركات الصغيرة والمتوسطة والناشئة.", features: ["تمويل رأس مال عامل", "تمويل رواتب", "فترات سماح"] }
    ]
  },
  debt_solutions: {
    title: "حلول المديونيات",
    icon: <RefreshCw className="text-gold" size={32} />,
    intro: "استعد استقرارك المالي من خلال استراتيجيات متقدمة لإدارة الديون ومعالجة التعثرات، مصممة لمنحك فرصة جديدة لإدارة ميزانيتك بفعالية.",
    subServices: [
      { id: "reschedule", name: "إعادة جدولة القرض", description: "تمديد فترة السداد لتخفيض القسط الشهري بما يتناسب مع تغير دخلك أو ظروفك الراهنة.", features: ["تخفيض القسط الشهري", "تمديد مدة التمويل", "تحسين التدفق النقدي"] },
      { id: "consolidation", name: "توحيد الالتزامات", description: "دمج كافة أقساطك (القروض والبطاقات) في قسط واحد ميسر لتخفيف العبء الشهري المترتب عليك.", features: ["قسط موحد أقل", "نسبة ربح منافسة", "ترتيب الميزانية الشخصية"] },
      { id: "settlement", name: "سداد المتعثرات", description: "توفير حلول سيولة مؤقتة لسداد المديونيات المتأخرة في سجل سمة ورفع إيقاف الخدمات نظامياً.", features: ["تحديث سجل سمة", "رفع إيقاف الخدمات", "تأهيل لتمويل جديد"] }
    ]
  },
  legal: {
    title: "الخدمات القضائية والعدلية",
    icon: <Scale className="text-gold" size={32} />,
    intro: "فريق قانوني متخصص لحماية حقوقك ومعالجة ملفاتك القضائية أمام الجهات المختصة، مع خبرة واسعة في أنظمة التنفيذ واللوائح المالية.",
    subServices: [
      { id: "litigation", name: "رفع الدعاوى المالية", description: "تمثيل قانوني محترف للمطالبة بالحقوق والتعويضات المالية.", features: ["صياغة لوائح الادعاء", "الترافع والتمثيل", "متابعة الأحكام"] },
      { id: "execution", name: "معالجة ملفات التنفيذ", description: "حلول نظامية لطلبات التنفيذ وإيقاف الخدمات المتعلقة بالديون.", features: ["طلب مهلة سداد", "رفع إيقاف الخدمات", "تسوية الديون"] },
      { id: "objection", name: "الاعتراضات القانونية", description: "إعداد الاعتراضات القانونية على القرارات والأحكام المالية.", features: ["تحليل الأسانيد", "صياغة قانونية محكمة", "رفع الاعتراض فوراً"] }
    ]
  },
  banking: {
    title: "الخدمات المصرفية",
    icon: <Building2 className="text-gold" size={32} />,
    intro: "نسهل لك التعامل مع القطاع المصرفي عبر تنظيم الحسابات والحلول الرقمية وتحديث البيانات لضمان استمرارية عملياتك المالية.",
    subServices: [
      { id: "pos", name: "نقاط البيع والمحافظ", description: "توفير حلول دفع رقمية متطورة تزيد من كفاءة مبيعاتك.", features: ["تركيب فوري", "عمولات منافسة", "دعم فني 24/7"] },
      { id: "account-org", name: "تنظيم الحسابات البنكية", description: "تحديث البيانات ومعالجة الحسابات المجمدة وضمان الامتثال.", features: ["تحديث KYC", "معالجة الحجوزات", "فتح حسابات متخصصة"] }
    ]
  },
  realestate: {
    title: "الخدمات العقارية",
    icon: <Home className="text-gold" size={32} />,
    intro: "حلول عقارية متكاملة تشمل التوثيق، التقييم، والوساطة لضمان استثمارك العقاري الأمثل وتوثيق ملكيتك نظامياً.",
    subServices: [
      { id: "valuation", name: "التقييم العقاري", description: "تقارير تقييم معتمدة للأغراض التمويلية أو البيع والشراء.", features: ["مقيمون معتمدون", "دقة عالية", "سرعة الإنجاز"] },
      { id: "notary", name: "التوثيق والإفراغ", description: "إجراءات صكوك الملكية والإفراغ العقاري عبر منصة ناجز.", features: ["فرز الوحدات", "دمج الصكوك", "تحديث الصكوك القديمة"] }
    ]
  },
  zakat: {
    title: "الخدمات الزكوية والضريبية",
    icon: <Receipt className="text-gold" size={32} />,
    intro: "نساعد أصحاب المنشآت في الالتزام بالمتطلبات الزكوية والضريبية وتقديم الاعتراضات الفنية لتجنب التكاليف الإضافية.",
    subServices: [
      { id: "vat-returns", name: "الإقرارات الضريبية", description: "إعداد وتقديم إقرارات ضريبة القيمة المضافة بدقة واحترافية.", features: ["مراجعة الفواتير", "الالتزام بالمواعيد", "تجنب الغرامات"] }
    ]
  },
  credit: {
    title: "الخدمات الائتمانية",
    icon: <BarChart3 className="text-gold" size={32} />,
    intro: "حسن سجلك الائتماني وارفع درجة تقييمك في 'سمة' من خلال خدماتنا التحليلية والخطط التصحيحية المتخصصة.",
    subServices: [
      { id: "simah-correction", name: "تصحيح سجل سمة", description: "خطة عمل متكاملة لتحديث الحالة الائتمانية ومعالجة التعثرات.", features: ["تحديث البيانات", "معالجة التعثرات القديمة", "تقرير دوري"] }
    ]
  },
  consulting: {
    title: "الخدمات الاستشارية",
    icon: <MessageSquare className="text-gold" size={32} />,
    intro: "استشارات مالية وائتمانية مهنية تساعدك في اتخاذ قراراتك الاستثمارية والتمويلية بناءً على تحليل دقيق.",
    subServices: [
      { id: "financial-planning", name: "التخطيط المالي الشخصي", description: "إدارة الدخل والمصروفات لبناء مدخرات مستدامة ومستقبل آمن.", features: ["هيكلة الديون", "ميزانية العائلة", "أهداف مالية"] }
    ]
  }
};

const ServiceRequestForm: React.FC<{ serviceType: string, subServiceName: string }> = ({ serviceType, subServiceName }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const rawData = Object.fromEntries(formData.entries());
    
    // Enterprise logic: Save locally + Email notify
    const serviceData = {
      ...rawData,
      Service_Category: serviceType,
      Sub_Service: subServiceName,
    };

    try {
      await ApiService.submitRequest(serviceData);
      setSubmitted(true);
    } catch (err) {
      setError("تعذر إرسال الطلب، يرجى المحاولة لاحقاً.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-[24px] p-8 text-center animate-in zoom-in duration-300 w-full">
        <CheckCircle2 className="text-green-600 mx-auto mb-4" size={48} />
        <h3 className="text-[18px] font-extrabold text-brand mb-2">تم استلام طلبك لـ {subServiceName}</h3>
        <p className="text-[13px] text-brand font-bold leading-relaxed">يمكنك الآن تتبع حالة طلبك عبر "لوحة تحكم العميل" في أعلى الصفحة.</p>
        <Button className="mt-6 w-full" onClick={() => setSubmitted(false)}>تقديم طلب آخر</Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[24px] border border-gold/30 p-5 shadow-sm w-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
          <Send size={24} />
        </div>
        <div>
          <h3 className="text-[16px] font-extrabold text-brand">طلب {subServiceName}</h3>
          <p className="text-[11px] text-muted">سيتم تسجيل الطلب في ملفك الائتماني لدينا</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-brand block pr-1">اسم صاحب الطلب</label>
            <input name="name" required type="text" className="w-full p-3 rounded-[14px] border border-gray-100 bg-gray-50 text-[13px] outline-none focus:border-gold transition-all" placeholder="الاسم الكامل" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-brand block pr-1">رقم الهوية الوطنية</label>
            <input name="nationalId" required type="number" className="w-full p-3 rounded-[14px] border border-gray-100 bg-gray-50 text-[13px] outline-none focus:border-gold transition-all" placeholder="رقم الهوية" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-brand block pr-1">رقم الجوال</label>
            <input name="phone" required type="tel" className="w-full p-3 rounded-[14px] border border-gray-100 bg-gray-50 text-[13px] outline-none focus:border-gold transition-all dir-ltr text-right" placeholder="05xxxxxxxx" />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-brand block pr-1">موجز عن الحالة المالية</label>
          <textarea name="message" className="w-full p-3 rounded-[14px] border border-gray-100 bg-gray-50 text-[13px] outline-none focus:border-gold transition-all h-24 resize-none" placeholder="اكتب نبذة مختصرة عن احتياجك..."></textarea>
        </div>
        
        {error && <div className="p-3 bg-red-50 text-red-600 rounded-xl text-[11px] font-bold border border-red-100">{error}</div>}

        <Button disabled={loading} type="submit" className="w-full h-12 gap-2 text-[14px] shadow-lg group">
          {loading ? "جاري المعالجة..." : "إرسال وتتبع الطلب"}
          {!loading && <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />}
        </Button>
      </form>
    </div>
  );
};

export const ServiceDetailPage: React.FC<{ type: string; subType?: string }> = ({ type, subType }) => {
  const content = SERVICES_CONTENT[type];
  const [selectedSubService, setSelectedSubService] = useState<SubService | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (content) {
      if (subType) {
        const found = content.subServices.find(s => s.id === subType);
        setSelectedSubService(found || content.subServices[0]);
      } else {
        setSelectedSubService(content.subServices[0]);
      }
    }
  }, [type, subType, content]);

  const handleGoHome = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!content) return null;

  return (
    <PageLayout title={content.title}>
      <div className="space-y-8 w-full max-w-full">
        <div className="flex flex-col gap-4 bg-gradient-to-br from-brand/5 to-gold/5 p-5 rounded-[24px] border border-gold/10 w-full overflow-hidden">
           <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center shrink-0">
             {content.icon}
           </div>
           <p className="text-[13px] leading-7 text-brand font-bold text-justify">{content.intro}</p>
        </div>

        <div className="w-full">
          <div className="flex items-center gap-2 mb-4">
             <div className="h-1 w-6 bg-gold rounded-full"></div>
             <h3 className="text-[15px] font-extrabold text-brand">اختر الخدمة المطلوبة:</h3>
          </div>
          <div className="grid grid-cols-1 gap-2.5 w-full">
            {content.subServices.map((sub) => (
              <button key={sub.id} onClick={() => setSelectedSubService(sub)} className={`p-4 rounded-[20px] text-right border-2 transition-all duration-300 relative overflow-hidden group w-full ${selectedSubService?.id === sub.id ? 'border-gold bg-[#FFFBF2] shadow-md ring-4 ring-gold/5' : 'border-gray-50 bg-white hover:border-gold/30 shadow-sm'}`}>
                <div className="flex justify-between items-center mb-1">
                  <h4 className={`text-[14px] font-extrabold transition-colors ${selectedSubService?.id === sub.id ? 'text-brand' : 'text-brand/80'}`}>{sub.name}</h4>
                  {selectedSubService?.id === sub.id && <BadgeCheck size={18} className="text-gold" />}
                </div>
                <p className="text-[11px] text-brand/80 font-bold line-clamp-2 leading-5">{sub.description}</p>
              </button>
            ))}
          </div>
        </div>

        {selectedSubService && (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 space-y-6 w-full">
            <Card className="bg-[#F9F6FF] dark:bg-[#1a0b25] border-gold/30 shadow-xl !p-6 w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[17px] font-extrabold text-brand dark:text-gold">{selectedSubService.name}</h3>
                <span className="bg-brand/10 dark:bg-white/10 px-3 py-1 rounded-full text-[10px] font-black text-brand dark:text-gold border border-brand/20">تفاصيل</span>
              </div>
              <p className="text-[13px] text-brand dark:text-gray-100 font-black leading-7 mb-6">{selectedSubService.description}</p>
              <div className="grid grid-cols-1 gap-2.5 w-full">
                {selectedSubService.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-[12px] text-brand dark:text-white font-black bg-white dark:bg-white/5 p-2.5 rounded-xl border border-brand/10">
                    <Zap size={14} className="text-gold shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </Card>
            <ServiceRequestForm serviceType={content.title} subServiceName={selectedSubService.name} />
          </div>
        )}
      </div>
    </PageLayout>
  );
};
