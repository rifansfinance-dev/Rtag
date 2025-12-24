
import React, { useState, useEffect } from 'react';
import { Section, SectionHeader, Card, Button } from './Shared';
import { Banknote, Car, Home, Building2, Calculator, ArrowLeft, RefreshCw, Layers, Wallet, CheckCircle2, AlertCircle, PieChart, Percent, ShieldCheck, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const FINANCE_TYPES = [
  {
    id: 'personal',
    title: 'التمويل الشخصي',
    icon: <Banknote size={24} />,
    desc: 'سيولة نقدية فورية تغطي احتياجاتك بمرونة عالية وفترات سداد تصل إلى 60 شهرًا.',
    features: ['بدون تحويل راتب (لبعض الجهات)', 'هامش ربح منافس', 'إجراءات رقمية']
  },
  {
    id: 'realestate',
    title: 'التمويل العقاري',
    icon: <Home size={24} />,
    desc: 'امتلك منزلك الآن أو احصل على تمويل بضمان عقارك الحالي بشروط ميسرة.',
    features: ['مدعوم وغير مدعوم', 'فترة سداد حتى 25 سنة', 'إعفاء في حالة الوفاة']
  },
  {
    id: 'auto',
    title: 'التمويل التأجيري',
    icon: <Car size={24} />,
    desc: 'امتلك سيارة أحلامك بنظام التأجير المنتهي بالتمليك أو المرابحة.',
    features: ['بدون دفعة أولى', 'تأمين شامل', 'موافقات فورية']
  },
  {
    id: 'sme',
    title: 'تمويل المنشآت',
    icon: <Building2 size={24} />,
    desc: 'حلول تمويلية لدعم رأس المال العامل وتوسع المشاريع الصغيرة والمتوسطة.',
    features: ['دعم نقاط البيع', 'تمويل رواتب', 'فترات سماح']
  }
];

const FinanceServices: React.FC = () => {
  const { direction } = useLanguage();

  // Quick Calculator State
  const [salary, setSalary] = useState<number>(10000);
  const [obligations, setObligations] = useState<number>(0);
  const [amount, setAmount] = useState<number>(100000);
  const [years, setYears] = useState<number>(5);
  const [profitRate, setProfitRate] = useState<number>(3.5); // Annual Profit Rate %
  
  // Results State
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [totalProfit, setTotalProfit] = useState<number>(0);
  const [totalDue, setTotalDue] = useState<number>(0);
  const [isEligible, setIsEligible] = useState<boolean>(true);
  const [maxLoan, setMaxLoan] = useState<number>(0);

  useEffect(() => {
    // Calculation Logic
    const months = years * 12;
    const calculatedTotalProfit = amount * (profitRate / 100) * years;
    const calculatedTotalDue = amount + calculatedTotalProfit;
    const payment = calculatedTotalDue / months;

    setTotalProfit(calculatedTotalProfit);
    setTotalDue(calculatedTotalDue);
    setMonthlyPayment(payment);

    // Check Eligibility
    const DBR_RATIO = 0.33;
    const maxInstallment = salary * DBR_RATIO;
    const remainingCapacity = Math.max(0, maxInstallment - obligations);
    setIsEligible(payment <= remainingCapacity);

    // Max Possible Loan
    const maxPrincipal = (remainingCapacity * months) / (1 + (profitRate / 100) * years);
    setMaxLoan(maxPrincipal > 0 ? maxPrincipal : 0);
  }, [amount, years, salary, obligations, profitRate]);

  const handleNavigateToService = (subType: string) => {
    window.location.hash = `#/service/finance/${subType}`;
  };

  const goToDebtSolutions = () => {
    window.location.hash = '#/service/debt_solutions';
  };

  return (
    <Section id="rf-finance-services">
      
      {/* Hero / Intro Card */}
      <div className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#1a0b25] to-[#2d0f36] border border-gold/30 shadow-lg p-6 mb-6 text-white">
        <div className="absolute top-0 left-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-gold mb-3 border border-white/10">
            <CheckCircle2 size={12} />
            <span>وسيط رقمي معتمد</span>
          </div>
          <h2 className="text-[20px] font-extrabold mb-2 leading-tight">
            بوابة ريفانس للتمويل الرقمي
          </h2>
          <p className="text-[13px] text-gray-300 leading-7 max-w-[400px]">
            نبتكر حلولاً تمويلية مرنة نربطك من خلالها بأكثر من 15 جهة تمويلية، لنضمن لك السيولة التي تحتاجها بأقل الإجراءات وأفضل الشروط.
          </p>
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {FINANCE_TYPES.map((item) => (
            <button 
              key={item.id} 
              onClick={() => handleNavigateToService(item.id)}
              className="group text-right bg-white dark:bg-[#12031a] rounded-[18px] p-4 border border-gold/20 shadow-sm hover:border-gold/60 hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-gold transition-colors">
                  {item.icon}
                </div>
                <div className="text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  {direction === 'rtl' ? <ArrowLeft size={16} /> : <ChevronLeft size={16} className="rotate-180" />}
                </div>
              </div>
              <h3 className="text-[14px] font-extrabold text-brand dark:text-white mb-2">{item.title}</h3>
              {/* التعديل هنا: نص النبذة باللون البنفسجي الغامق */}
              <p className="text-[11px] text-brand dark:text-gray-300 font-bold leading-relaxed mb-3 min-h-[40px]">
                {item.desc}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.features.map((feat, idx) => (
                  <span key={idx} className="text-[9px] bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 px-2 py-1 rounded-md text-brand dark:text-gold font-bold">
                    {feat}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Call to Debt Solutions Landing */}
        <div className="mb-8">
           <Card className="bg-gradient-to-r from-brand to-brand-soft border-gold/50 !p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center text-gold">
                    <RefreshCw size={24} />
                 </div>
                 <div>
                    <h3 className="text-[16px] font-extrabold text-gold">هل تعاني من تعثرات مالية؟</h3>
                    <p className="text-[12px] opacity-80">نقدم حلول إعادة الجدولة وتوحيد الالتزامات في صفحة مستقلة.</p>
                 </div>
              </div>
              <Button onClick={goToDebtSolutions} className="bg-white text-brand hover:bg-gold transition-colors whitespace-nowrap gap-2">
                عرض حلول المديونيات
                <ChevronLeft size={14} />
              </Button>
           </Card>
        </div>

        {/* Interactive Smart Tool: Quick Calculator */}
        <div>
          <SectionHeader 
             eyebrow="أدوات ذكية" 
             title="حاسبة التمويل المتقدمة" 
             subtitle="احسب تمويلك بدقة واعرف التكاليف التقريبية بناءً على دخلك"
          />
          
          <div className="bg-brand text-white rounded-[24px] p-5 shadow-xl border border-gold/30 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl translate-x-10 -translate-y-10"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl -translate-x-5 translate-y-5"></div>
            
            <div className="relative z-10 flex flex-col gap-6">
              
              {/* Sliders Container */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-1">
                <div className="space-y-5">
                   {/* Salary Input */}
                    <div>
                        <div className="flex justify-between text-[11px] text-gold mb-1.5 font-bold">
                            <span>الراتب الشهري (الإجمالي)</span>
                            <span className="font-mono text-white bg-white/10 px-2 py-0.5 rounded">{salary.toLocaleString()} ر.س</span>
                        </div>
                        <input 
                            type="range" min="3000" max="50000" step="500" value={salary}
                            onChange={(e) => setSalary(Number(e.target.value))}
                            className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold hover:accent-gold/90 transition-all"
                        />
                    </div>

                    {/* Obligations Input */}
                    <div>
                        <div className="flex justify-between text-[11px] text-gold mb-1.5 font-bold">
                            <span>الالتزامات الشهرية</span>
                            <span className="font-mono text-white bg-white/10 px-2 py-0.5 rounded">{obligations.toLocaleString()} ر.س</span>
                        </div>
                        <input 
                            type="range" min="0" max={Math.max(5000, salary * 0.7)} step="100" value={obligations}
                            onChange={(e) => setObligations(Number(e.target.value))}
                            className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold hover:accent-gold/90 transition-all"
                        />
                    </div>
                    
                    {/* Amount Input */}
                    <div>
                        <div className="flex justify-between text-[11px] text-gold mb-1.5 font-bold">
                            <span>مبلغ التمويل المطلوب</span>
                            <span className="font-mono text-white bg-white/10 px-2 py-0.5 rounded">{amount.toLocaleString()} ر.س</span>
                        </div>
                        <input 
                            type="range" min="10000" max="1000000" step="5000" value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold hover:accent-gold/90 transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-5">
                    {/* Profit Rate Input */}
                    <div>
                        <div className="flex justify-between text-[11px] text-gold mb-1.5 font-bold">
                            <span className="flex items-center gap-1"><Percent size={12} /> هامش الربح السنوي (تقديري)</span>
                            <span className="font-mono text-white bg-white/10 px-2 py-0.5 rounded">{profitRate}%</span>
                        </div>
                        <input 
                            type="range" min="1.5" max="10.0" step="0.1" value={profitRate}
                            onChange={(e) => setProfitRate(Number(e.target.value))}
                            className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold hover:accent-gold/90 transition-all"
                        />
                        <div className="flex justify-between text-[9px] text-gray-400 mt-1">
                            <span>1.5%</span>
                            <span>10%</span>
                        </div>
                    </div>

                    {/* Years Input */}
                    <div>
                        <div className="flex justify-between text-[11px] text-gold mb-1.5 font-bold">
                            <span>مدة السداد</span>
                            <span className="font-mono text-white bg-white/10 px-2 py-0.5 rounded">{years} سنوات</span>
                        </div>
                        <input 
                            type="range" min="1" max="5" step="1" value={years}
                            onChange={(e) => setYears(Number(e.target.value))}
                            className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold hover:accent-gold/90 transition-all"
                        />
                        <div className="flex justify-between text-[9px] text-gray-400 mt-1">
                            <span>1 سنة</span>
                            <span>5 سنوات</span>
                        </div>
                    </div>

                    {/* Max Loan Display */}
                    <div className="bg-white/10 rounded-[16px] p-3 border border-white/10">
                         <div className="text-[10px] text-gray-300 mb-1">أعلى مبلغ تمويل محتمل (بناءً على 33% من الراتب)</div>
                         <div className="text-[20px] font-extrabold text-gold font-mono">{Math.floor(maxLoan).toLocaleString()} <span className="text-[10px]">ر.س</span></div>
                    </div>
                </div>
              </div>

              {/* Advanced Result Dashboard */}
              <div className={`rounded-[20px] p-4 transition-colors duration-300 border backdrop-blur-md ${isEligible ? 'bg-white/10 border-white/20' : 'bg-red-900/20 border-red-500/30'}`}>
                 
                 {/* Main Result: Monthly Payment */}
                 <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors ${isEligible ? 'bg-gold text-brand' : 'bg-red-500 text-white'}`}>
                           {isEligible ? <Calculator size={24} /> : <AlertCircle size={24} />}
                        </div>
                        <div>
                            <div className="text-[11px] text-gray-300 mb-0.5">القسط الشهري المتوقع</div>
                            <div className="text-[24px] font-extrabold text-white font-mono leading-none">
                                {Math.round(monthlyPayment).toLocaleString()} <span className="text-[12px] font-normal text-gold">ر.س</span>
                            </div>
                        </div>
                    </div>
                    
                    <a href="https://wa.me/966125911227" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                        <button className="w-full sm:w-auto bg-white text-brand px-5 py-2.5 rounded-full text-[12px] font-bold flex items-center justify-center gap-2 hover:bg-gold hover:text-brand transition-colors shadow-lg">
                            <span>اطلب هذا التمويل</span>
                            <ArrowLeft size={14} />
                        </button>
                    </a>
                 </div>

                 {/* Detailed Breakdown Grid */}
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center md:text-right">
                    <div className="bg-black/20 rounded-[12px] p-3 border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-1 flex items-center justify-center md:justify-start gap-1">
                            <Banknote size={10} /> مبلغ التمويل
                        </div>
                        <div className="text-[14px] font-bold text-white font-mono">{amount.toLocaleString()}</div>
                    </div>
                    <div className="bg-black/20 rounded-[12px] p-3 border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-1 flex items-center justify-center md:justify-start gap-1">
                            <PieChart size={10} /> إجمالي الأرباح
                        </div>
                        <div className="text-[14px] font-bold text-gold font-mono">{Math.round(totalProfit).toLocaleString()}</div>
                    </div>
                    <div className="bg-black/20 rounded-[12px] p-3 border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-1 flex items-center justify-center md:justify-start gap-1">
                            <Wallet size={10} /> الإجمالي المستحق
                        </div>
                        <div className="text-[14px] font-bold text-white font-mono">{Math.round(totalDue).toLocaleString()}</div>
                    </div>
                    <div className="bg-black/20 rounded-[12px] p-3 border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-1 flex items-center justify-center md:justify-start gap-1">
                            <CheckCircle2 size={10} /> حالة الاستحقاق
                        </div>
                        <div className={`text-[12px] font-bold ${isEligible ? 'text-green-400' : 'text-red-400'}`}>
                            {isEligible ? 'مؤهل (33%)' : 'غير مؤهل'}
                        </div>
                    </div>
                 </div>
                 
                 {!isEligible && (
                     <div className="mt-3 text-[10px] text-red-300 font-bold bg-red-900/20 p-2 rounded-lg text-center border border-red-500/20">
                         تنبيه: القسط الشهري يتجاوز حد الاستقطاع النظامي (33%) من إجمالي الراتب. يرجى تقليل المبلغ أو زيادة المدة.
                     </div>
                 )}
              </div>
              
              <div className="text-[9px] text-gray-400 text-center opacity-70 px-4">
                * جميع الأرقام والنسب تقريبية وتخضع لتقييم السجل الائتماني (سمة) وسياسات جهة التمويل المعتمدة.
              </div>

            </div>
          </div>
        </div>

      </div>
    </Section>
  );
};

export default FinanceServices;
