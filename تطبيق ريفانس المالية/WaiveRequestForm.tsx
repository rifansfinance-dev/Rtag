
import React, { useState, useRef, useEffect } from 'react';
import { X, Plus, Trash2, ArrowRight, CheckCircle, AlertCircle, Lock, Calendar, Hash, ShieldCheck, Wallet, FileCheck, Briefcase, Paperclip, FileText, Upload, ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from './Shared';
import { ApiService } from '../services/api';
import Footer from './Footer';

interface WaiveRequestFormProps {
  onClose: () => void;
}

const REGION_CITIES: Record<string, string[]> = {
  "الرياض": ["الرياض","الدرعية","الخرج","الدوادمي","المجمعة","القويعية","وادي الدواسر","الزلفي","شقراء","حوطة بني تميم","الأفلاج","السليل","ضرما","المزاحمية"],
  "مكة المكرمة": ["مكة المكرمة","جدة","الطائف","رابغ","خليص","الليث","القنفذة","العرضيات","الكامل"],
  "المدينة": ["المدينة المنورة","ينبع","العلا","بدر","الحناكية","خيبر"],
  "القصيم": ["بريدة","عنيزة","الرس","البكيرية","البدائع","المذنب","عيون الجواء","رياض الخبراء"],
  "الشرقية": ["الدمام","الخبر","الظهران","القطيف","الأحساء","الجبيل","الخفجي","حفر الباطن","بقيق","رأس تنورة"],
  "عسير": ["أبها","خميس مشيط","بيشة","محايل عسير","النماص","رجال ألمع"],
  "تبوك": ["تبوك","الوجه","ضباء","تيماء","أملج","حقل"],
  "حائل": ["حائل","بقعاء","الغزالة","الشنان"],
  "الحدود الشمالية": ["عرعر","رفحاء","طريف","العويقلية"],
  "جازان": ["جيزان","صبيا","أبو عريش","صامطة","بيش","الدرب"],
  "نجران": ["نجران","شرورة","حبونا","بدر الجنوب"],
  "الباحة": ["الباحة","بلجرشي","المندق","المخواة"],
  "الجوف": ["سكاكا","القريات","دومة الجندل","طبرجل"]
};

const BANKS = [
  "البنك الأهلي السعودي (SNB)", "مصرف الراجحي", "بنك الرياض", 
  "البنك السعودي البريطاني (ساب)", "البنك السعودي الفرنسي", "بنك البلاد", 
  "بنك الجزيرة", "بنك الإنماء", "بنك الخليج الدولي - السعودية", "جهة تمويلية أخرى"
];

const JOB_STATUSES = [
  "موظف حكومي", "موظف قطاع خاص", "عسكري", "متقاعد", "غير موظف / عاطل", "طالب", "أخرى"
];

const DOCUMENT_TYPES = [
  "التقرير الطبي المعتمد",
  "صورة الهوية الوطنية",
  "كشف حساب (آخر 3 أشهر)",
  "خطاب إنهاء الخدمة",
  "صك ولاية (إن وجد)",
  "أخرى"
];

interface DocRow {
  id: string;
  type: string;
  file: File | null;
}

const WaiveRequestForm: React.FC<WaiveRequestFormProps> = ({ onClose }) => {
  const [requestId, setRequestId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [region, setRegion] = useState('');
  const [products, setProducts] = useState([{ id: 1, type: '', amount: '' }]);
  const [totalAmount, setTotalAmount] = useState(0);
  
  const [docRows, setDocRows] = useState<DocRow[]>([
    { id: 'initial-1', type: '', file: null }
  ]);

  const [agreements, setAgreements] = useState({
    authorization: false,
    terms: false
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2,'0');
    const mm = String(now.getMonth()+1).padStart(2,'0');
    const rand = Math.floor(100 + Math.random()*900);
    setRequestId(`RF-W-${dd}${mm}-${rand}`);
  }, []);

  useEffect(() => {
    const total = products.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);
    setTotalAmount(total);
  }, [products]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#0047AB'; 
    }
  }, []);

  const addDocRow = () => {
    setDocRows([...docRows, { id: Math.random().toString(36).substr(2, 9), type: '', file: null }]);
  };

  const removeDocRow = (id: string) => {
    if (docRows.length > 1) {
      setDocRows(docRows.filter(row => row.id !== id));
    }
  };

  const updateDocRow = (id: string, field: keyof DocRow, value: any) => {
    setDocRows(docRows.map(row => row.id === id ? { ...row, [field]: value } : row));
  };

  const handleFileChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      updateDocRow(id, 'file', e.target.files[0]);
    }
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true); setHasSignature(true);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.beginPath(); ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.lineTo(clientX - rect.left, clientY - rect.top); ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);
  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) { ctx.clearRect(0, 0, canvas.width, canvas.height); setHasSignature(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasSignature) { alert('يرجى التوقيع في المربع المخصص قبل الإرسال.'); return; }
    if (!agreements.authorization || !agreements.terms) { 
      alert('يرجى الموافقة على جميع الإقرارات المطلوبة.'); 
      return; 
    }

    setIsSubmitting(true);
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const rawData = Object.fromEntries(formData.entries());
    
    const serviceData = {
      ...rawData,
      requestId,
      Service_Category: "الإعفاء بسبب العجز الكلي وعدم اللياقة الطبية",
      Sub_Service: "عجز كلي وعدم لياقة طبية للعمل",
      productsTotal: totalAmount.toString(),
      signatureData: canvasRef.current?.toDataURL(),
      documentsCount: docRows.filter(d => d.file !== null).length
    };

    try {
      await ApiService.submitRequest(serviceData);
      setIsSuccess(true);
    } catch (error) {
      alert("حدث خطأ أثناء معالجة الطلب.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const addProduct = () => setProducts([...products, { id: Date.now(), type: '', amount: '' }]);
  const removeProduct = (id: number) => setProducts(products.filter(p => p.id !== id));
  const updateProduct = (id: number, field: 'type' | 'amount', value: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#F5F4FA] flex items-center justify-center p-4">
        <div className="bg-white rounded-[24px] border border-gold shadow-2xl p-6 sm:p-8 max-w-md w-full text-center animate-in zoom-in duration-300">
           <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="text-green-600" size={32} />
           </div>
           <h2 className="text-[18px] sm:text-[22px] font-extrabold text-brand mb-2">تم تسجيل طلب الإعفاء بنجاح</h2>
           <p className="text-[12px] sm:text-[13px] text-muted mb-6 leading-relaxed">
             تم استلام طلبك وتوليد ملف رقمي برقم: 
             <span className="font-bold text-brand block mt-1 text-[15px] sm:text-[16px]">{requestId}</span>
             سيظهر الطلب في لوحة تحكم ملفك الشخصي فوراً للمتابعة.
           </p>
           <Button onClick={onClose} className="w-full">إغلاق والعودة</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-[#F5F4FA] overflow-y-auto overflow-x-hidden animate-in slide-in-from-bottom duration-300">
      <div className="sticky top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gold/30 h-[60px] flex items-center justify-between px-4 z-50 shadow-sm">
        <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-brand"><ArrowRight size={20} /></button>
        <span className="text-[11px] sm:text-[13px] font-extrabold text-brand truncate pr-2">نموذج الإعفاء بسبب العجز الكلي وعدم اللياقة الطبية</span>
        <div className="w-10"></div>
      </div>

      <div className="max-w-[980px] mx-auto px-3 sm:px-4 py-6 pb-12">
        <form onSubmit={handleSubmit} className="bg-white rounded-[16px] border border-gold/45 shadow-sm p-4 sm:p-8">
          <div className="mb-6 border-b border-gray-100 pb-4">
             <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-2">
               <h1 className="text-[18px] sm:text-[20px] font-extrabold text-brand">بيانات ملف العميل</h1>
               <span className="bg-gold text-white px-3 py-1 rounded-full text-[10px] sm:text-[12px] font-bold tracking-wider font-mono self-start sm:self-auto">{requestId}</span>
             </div>
             <p className="text-[11px] sm:text-[12px] text-muted leading-relaxed">بيانات الطلب تخضع لسرية المعلومات المتقدمة وفق ضوابط الأمن السيبراني.</p>
          </div>

          {/* معلومات العميل */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
             <div className="md:col-span-2">
               <label className="block text-[11px] sm:text-[12px] font-bold text-brand mb-1.5">الاسم الثلاثي كما في الهوية <span className="text-red-500">*</span></label>
               <input type="text" name="fullName" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[12px] sm:text-[13px] outline-none" placeholder="الاسم الكامل" />
             </div>
             <div>
                <label className="block text-[11px] sm:text-[12px] font-bold text-brand mb-1.5">رقم الهوية الوطنية <span className="text-red-500">*</span></label>
                <input type="number" name="nationalId" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[12px] sm:text-[13px] outline-none" placeholder="10 أرقام" />
             </div>
             <div>
                <label className="block text-[11px] sm:text-[12px] font-bold text-brand mb-1.5">رقم التواصل المباشر <span className="text-red-500">*</span></label>
                <input type="tel" name="mobile" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[12px] sm:text-[13px] outline-none" placeholder="05xxxxxxxx" />
             </div>
             <div>
                <label className="block text-[11px] sm:text-[12px] font-bold text-brand mb-1.5">المنطقة <span className="text-red-500">*</span></label>
                <select name="region" value={region} onChange={(e) => setRegion(e.target.value)} required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[12px] sm:text-[13px] outline-none bg-white">
                  <option value="">اختر المنطقة</option>
                  {Object.keys(REGION_CITIES).map(r => <option key={r} value={r}>{r}</option>)}
                </select>
             </div>
             <div>
                <label className="block text-[11px] sm:text-[12px] font-bold text-brand mb-1.5">المدينة <span className="text-red-500">*</span></label>
                <select name="city" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[12px] sm:text-[13px] outline-none bg-white">
                  <option value="">اختر المدينة</option>
                  {region && REGION_CITIES[region]?.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
             </div>
             <div>
                <label className="block text-[11px] sm:text-[12px] font-bold text-brand mb-1.5">الحالة الوظيفية <span className="text-red-500">*</span></label>
                <select name="jobStatus" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[12px] sm:text-[13px] outline-none bg-white">
                  <option value="">اختر الحالة الوظيفية</option>
                  {JOB_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
             </div>
             <div>
                <label className="block text-[11px] sm:text-[12px] font-bold text-brand mb-1.5">الجهة التمويلية <span className="text-red-500">*</span></label>
                <select name="bank" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[12px] sm:text-[13px] outline-none bg-white">
                  <option value="">اختر البنك أو شركة التمويل</option>
                  {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
             </div>
          </div>

          {/* المنتجات التمويلية */}
          <div className="mt-8 mb-6 bg-[#FCFAF4] rounded-[16px] border border-gold/20 p-4">
             <div className="flex justify-between items-center mb-4">
               <h3 className="text-[12px] sm:text-[14px] font-bold text-brand flex items-center gap-2"><Wallet size={14} className="sm:w-4 sm:h-4" /> المنتجات التمويلية</h3>
               <button type="button" onClick={addProduct} className="text-[9px] font-bold text-brand bg-white border border-gold/40 px-3 py-1 rounded-full hover:bg-gold/5 transition-colors">+ إضافة</button>
             </div>
             <div className="space-y-4">
               {products.map((product, idx) => (
                 <div key={product.id} className="flex flex-col sm:flex-row gap-3 items-start sm:items-end bg-white/50 p-3 rounded-xl border border-gold/5">
                    <div className="w-full sm:flex-1">
                      <label className="block text-[10px] font-bold text-muted mb-1">نوع التمويل</label>
                      <select name={`productType_${idx}`} required value={product.type} onChange={(e) => updateProduct(product.id, 'type', e.target.value)} className="w-full p-2 rounded-[10px] border border-gold/20 text-[11px] sm:text-[12px] bg-white">
                         <option value="">اختر النوع</option>
                         <option value="تمويل شخصي">تمويل شخصي</option>
                         <option value="تمويل عقاري">تمويل عقاري</option>
                         <option value="بطاقة ائتمانية">بطاقة ائتمانية</option>
                      </select>
                    </div>
                    <div className="flex-1 w-full">
                      <label className="block text-[10px] font-bold text-muted mb-1">المبلغ المتبقي</label>
                      <input type="number" name={`productAmount_${idx}`} required value={product.amount} onChange={(e) => updateProduct(product.id, 'amount', e.target.value)} className="w-full p-2 rounded-[10px] border border-gold/20 text-[11px] sm:text-[12px]" placeholder="0.00" />
                    </div>
                    {products.length > 1 && <button type="button" onClick={() => removeProduct(product.id)} className="sm:mb-1 p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>}
                 </div>
               ))}
             </div>
             <div className="mt-4 pt-3 border-t border-gold/10 flex justify-between items-center px-1">
                <span className="text-[11px] sm:text-[12px] text-muted font-bold">إجمالي مبالغ الطلب:</span>
                <span className="text-[13px] sm:text-[15px] font-extrabold text-brand">{totalAmount.toLocaleString()} ر.س</span>
             </div>
          </div>

          <div className="mt-8 mb-8">
            <label className="block text-[11px] sm:text-[12px] font-bold text-brand mb-1.5 flex justify-between">
              <span>ملخص ووصف الحالة</span>
              <span className="text-muted font-normal text-[10px]">(اختياري)</span>
            </label>
            <textarea 
              name="caseSummary"
              rows={3}
              className="w-full p-3 rounded-[12px] border border-gold/30 text-[12px] sm:text-[13px] outline-none focus:ring-1 focus:ring-gold/20 transition-all resize-none"
              placeholder="يرجى كتابة نبذة عن الوضع الصحي أو المالي الحالي..."
            ></textarea>
          </div>

          {/* المستندات الداعمة - محدث بتصميم متقن وخطوط أصغر */}
          <div className="mb-10" dir="rtl">
             <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2 sm:gap-3">
                   <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FCFAF4] flex items-center justify-center border border-gold/20">
                      <FileText size={16} className="text-gold sm:w-5 sm:h-5" />
                   </div>
                   <h3 className="text-[14px] sm:text-[16px] font-extrabold text-[#22042C]">المستندات الداعمة</h3>
                </div>
                <button 
                   type="button" 
                   onClick={addDocRow}
                   className="flex items-center gap-1.5 bg-[#FCFAF4] border border-gold/20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-[11px] font-bold text-gold hover:bg-gold/5 transition-colors"
                >
                   <Plus size={14} />
                   <span>إرفاق مستند</span>
                </button>
             </div>

             <div className="space-y-3">
                {docRows.map((doc, index) => (
                   <div key={doc.id} className="relative bg-white rounded-[18px] sm:rounded-[28px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] p-1.5 sm:p-2 pr-4 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 animate-in slide-in-from-top-2">
                      <div className="relative flex-1 w-full">
                         <select 
                            required
                            value={doc.type}
                            onChange={(e) => updateDocRow(doc.id, 'type', e.target.value)}
                            className="w-full h-9 sm:h-10 bg-transparent border-none text-[11px] sm:text-[13px] text-brand/70 outline-none appearance-none pr-1"
                         >
                            <option value="">نوع المستند...</option>
                            {DOCUMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                         </select>
                         <div className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                            <ChevronDown size={14} />
                         </div>
                      </div>

                      <div className="flex items-center justify-between w-full sm:w-auto gap-2">
                         <div className="text-[9px] sm:text-[11px] text-muted truncate max-w-[120px] text-left px-2" dir="ltr">
                            {doc.file ? doc.file.name : 'لـ...'}
                         </div>
                         <div className="flex items-center gap-2">
                            <label className="cursor-pointer bg-[#F5F4FA] hover:bg-[#EAE9F0] px-4 py-2 rounded-full text-[10px] sm:text-[12px] font-bold text-[#4F86C6] transition-colors whitespace-nowrap">
                                اختيار ملف
                                <input 
                                   type="file" 
                                   className="hidden" 
                                   accept=".pdf,.jpg,.jpeg,.png"
                                   onChange={(e) => handleFileChange(doc.id, e)}
                                />
                            </label>
                            {docRows.length > 1 && (
                                <button 
                                   type="button" 
                                   onClick={() => removeDocRow(doc.id)} 
                                   className="p-1.5 text-red-400 hover:bg-red-50 rounded-full transition-colors"
                                >
                                   <Trash2 size={16} />
                                </button>
                            )}
                         </div>
                      </div>
                   </div>
                ))}
             </div>
             <p className="mt-4 text-center text-[9px] sm:text-[10px] text-muted italic">الصيغ المدعومة: PDF, JPG, PNG (بحد أقصى 5MB لكل ملف)</p>
          </div>

          {/* الموافقات والتعهدات */}
          <div className="mb-8 p-4 sm:p-8 bg-white rounded-[20px] sm:rounded-[28px] border border-[#F5F0F6] shadow-[0_4px_24px_rgba(0,0,0,0.03)]" dir="rtl">
             <div className="flex items-center justify-start gap-2 mb-6 sm:mb-8">
                <div className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full border-2 border-[#22042C]">
                  <CheckCircle size={14} className="text-[#22042C] sm:w-4 sm:h-4" />
                </div>
                <h3 className="text-[16px] sm:text-[18px] font-extrabold text-[#22042C]">الموافقات والتعهدات</h3>
             </div>
             
             <div className="space-y-5 sm:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4 cursor-pointer group" onClick={() => setAgreements({...agreements, authorization: !agreements.authorization})}>
                   <div className="relative flex items-center pt-1">
                      <input 
                        type="checkbox" 
                        readOnly
                        checked={agreements.authorization}
                        className="w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 border-gray-300 text-[#C7A969] focus:ring-0 cursor-pointer transition-colors"
                      />
                   </div>
                   <span className="text-[13px] sm:text-[15px] text-[#22042C]/80 leading-relaxed font-medium text-right flex-1 select-none">
                      أوافق على <span className="text-[#C7A969] border-b border-[#C7A969] cursor-pointer">تفويض ريفانس المالية</span> بالاطلاع على البيانات ودراسة الحالة.
                   </span>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 cursor-pointer group" onClick={() => setAgreements({...agreements, terms: !agreements.terms})}>
                   <div className="relative flex items-center pt-1">
                      <input 
                        type="checkbox" 
                        readOnly
                        checked={agreements.terms}
                        className="w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 border-gray-300 text-[#C7A969] focus:ring-0 cursor-pointer transition-colors"
                      />
                   </div>
                   <span className="text-[13px] sm:text-[15px] text-[#22042C]/80 leading-relaxed font-medium text-right flex-1 select-none">
                      أتعهد بصحة جميع البيانات المدخلة وأوافق على <span className="text-[#C7A969] border-b border-[#C7A969] cursor-pointer">الشروط والأحكام</span>.
                   </span>
                </div>
             </div>
          </div>

          <div className="mb-8">
             <div className="flex justify-between items-end mb-1.5 px-1">
                <label className="text-[11px] sm:text-[12px] font-bold text-brand">التوقيع الإلكتروني لمصادقة الطلب <span className="text-red-500">*</span></label>
                <button type="button" onClick={clearSignature} className="text-[9px] sm:text-[10px] text-red-500 hover:underline">إعادة التوقيع</button>
             </div>
             <div className="border border-gold/40 rounded-[12px] overflow-hidden bg-white h-[120px] sm:h-[130px] touch-none shadow-inner">
                <canvas ref={canvasRef} onMouseDown={startDrawing} onMouseMove={draw} onMouseUp={stopDrawing} onMouseLeave={stopDrawing} onTouchStart={startDrawing} onTouchMove={draw} onTouchEnd={stopDrawing} className="w-full h-full cursor-crosshair" />
             </div>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-gold/30">
             <div className="flex gap-2 sm:gap-3">
               <Button type="button" variant="ghost" onClick={onClose} className="flex-1 text-[12px] sm:text-[13px] py-2.5 sm:py-3">إلغاء</Button>
               <Button 
                type="submit" 
                disabled={isSubmitting || !agreements.authorization || !agreements.terms} 
                className={`flex-[2] shadow-lg text-[12px] sm:text-[13px] py-2.5 sm:py-3 ${(!agreements.authorization || !agreements.terms) ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}
               >
                 {isSubmitting ? 'جاري الإرسال...' : 'إرسال طلب الإعفاء'}
               </Button>
             </div>
          </div>
        </form>
        <Footer />
      </div>
    </div>
  );
};

export default WaiveRequestForm;
