
import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, CustomerRequest, UserProduct, UserDocument, RequestStatus } from '../types';
import { ApiService } from '../services/api';
import { X, User, Phone, CreditCard, LogOut, FileText, Clock, Briefcase, Edit, CheckCircle2, AlertTriangle, MapPin, Building2, Wallet, Plus, Trash2, FolderOpen, Upload, Paperclip, QrCode, RefreshCw, PhoneCall, AlertCircle } from 'lucide-react';
import { Button } from './Shared';
import Logo from './Logo';

interface CustomerDashboardProps {
  user: UserProfile;
  onClose: () => void;
  onLogout: () => void;
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ user, onClose, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'requests'>('profile');
  const [userData, setUserData] = useState<UserProfile>(user);
  const [isEditing, setIsEditing] = useState(false);
  const [requests, setRequests] = useState<CustomerRequest[]>([]);
  
  const [addingToWallet, setAddingToWallet] = useState(false);
  const [addedToWallet, setAddedToWallet] = useState(false);

  useEffect(() => {
    // تحميل الطلبات الخاصة بهذا المستخدم من قاعدة البيانات المحلية
    setRequests(ApiService.getUserRequests(user.nationalId));
  }, [user.nationalId, activeTab]);

  const handleSaveProfile = () => {
    localStorage.setItem(`user_${userData.nationalId}`, JSON.stringify(userData));
    setIsEditing(false);
  };

  const handleAddToWallet = () => {
    setAddingToWallet(true);
    setTimeout(() => {
        setAddingToWallet(false);
        setAddedToWallet(true);
        setTimeout(() => setAddedToWallet(false), 3000);
    }, 2000);
  };

  const getStatusConfig = (status: RequestStatus) => {
    switch(status) {
      case 'pending': return { label: 'قيد الانتظار', color: 'bg-amber-100 text-amber-700 border-amber-200', icon: <Clock size={12} /> };
      case 'processing': return { label: 'قيد الدراسة الفنية', color: 'bg-blue-100 text-blue-700 border-blue-200', icon: <RefreshCw size={12} className="animate-spin" /> };
      case 'contacted': return { label: 'جاري التواصل مع العميل', color: 'bg-purple-100 text-purple-700 border-purple-200', icon: <PhoneCall size={12} /> };
      case 'completed': return { label: 'مكتمل بنجاح', color: 'bg-green-100 text-green-700 border-green-200', icon: <CheckCircle2 size={12} /> };
      case 'rejected': return { label: 'مرفوض - يرجى التواصل', color: 'bg-red-100 text-red-700 border-red-200', icon: <AlertCircle size={12} /> };
      default: return { label: 'غير معروف', color: 'bg-gray-100 text-gray-700 border-gray-200', icon: <Clock size={12} /> };
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex justify-end transition-opacity duration-300">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[450px] h-full bg-[#F9F8FC] dark:bg-[#06010a] shadow-2xl flex flex-col animate-in slide-in-from-left duration-300 border-r border-gold/20">
        
        <div className="bg-white dark:bg-[#12031a] p-5 border-b border-gold/10 flex items-center justify-between sticky top-0 z-10">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center border border-gold/20">
                 <User size={20} />
              </div>
              <div>
                 <h2 className="text-[14px] font-bold text-brand dark:text-white">{userData.fullName}</h2>
                 <p className="text-[10px] text-muted">ملف رقم: <span className="font-mono text-gold">{userData.fileNumber || '---'}</span></p>
              </div>
           </div>
           <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
             <X size={18} />
           </button>
        </div>

        <div className="flex p-4 gap-2">
           <button 
             onClick={() => setActiveTab('profile')}
             className={`flex-1 py-2.5 rounded-[12px] text-[12px] font-bold transition-all flex items-center justify-center gap-2
               ${activeTab === 'profile' ? 'bg-brand text-gold shadow-md' : 'bg-white text-muted border border-gray-100 hover:bg-gray-50'}`}
           >
             <User size={14} />
             بياناتي
           </button>
           <button 
             onClick={() => setActiveTab('requests')}
             className={`flex-1 py-2.5 rounded-[12px] text-[12px] font-bold transition-all flex items-center justify-center gap-2
               ${activeTab === 'requests' ? 'bg-brand text-gold shadow-md' : 'bg-white text-muted border border-gray-100 hover:bg-gray-50'}`}
           >
             <div className="relative">
               <FileText size={14} />
               {requests.length > 0 && <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>}
             </div>
             طلباتي
           </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-8 custom-scrollbar">
           {activeTab === 'requests' && (
             <div className="space-y-3">
               <h3 className="text-[14px] font-extrabold text-brand dark:text-gold mb-4 border-r-4 border-gold pr-2">تتبع الطلبات المفتوحة</h3>
               {requests.length > 0 ? (
                 requests.map((req) => {
                   const config = getStatusConfig(req.status);
                   return (
                     <div key={req.id} className="bg-white dark:bg-[#12031a] p-4 rounded-[16px] border border-gold/20 shadow-sm group hover:border-gold/50 transition-all">
                        <div className="flex justify-between items-start mb-2">
                           <div className="flex items-center gap-2">
                             <div className={`w-2 h-2 rounded-full ${req.status === 'completed' ? 'bg-green-500' : 'bg-gold animate-pulse'}`}></div>
                             <h3 className="text-[13px] font-bold text-brand dark:text-white">{req.type}</h3>
                           </div>
                           <div className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${config.color}`}>
                              {config.icon}
                              {config.label}
                           </div>
                        </div>
                        <div className="text-[11px] text-muted font-mono mb-2 flex items-center gap-2">
                          <span className="bg-gray-100 dark:bg-white/5 px-1.5 py-0.5 rounded text-gray-500">{req.id}</span>
                          <span className="flex items-center gap-1"><Clock size={10} /> {req.date}</span>
                        </div>
                        <div className="mt-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                           <p className="text-[12px] text-brand dark:text-gray-300 font-medium">مرحلة المعالجة الحالية:</p>
                           <p className="text-[11px] text-muted dark:text-gray-400 mt-1">{req.description || 'جاري مراجعة طلبك من قبل الفريق الاستشاري.'}</p>
                        </div>
                     </div>
                   );
                 })
               ) : (
                 <div className="text-center py-10 text-muted flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-300">
                      <FileText size={32} />
                    </div>
                    <p className="text-[12px]">لا توجد طلبات نشطة حالياً</p>
                    <Button onClick={onClose} className="mt-2 h-9 text-[11px]">بدء رحلتك المالية</Button>
                 </div>
               )}
             </div>
           )}

           {activeTab === 'profile' && (
             <div className="space-y-4 pb-10">
               {/* Digital ID Card */}
               <div className="mb-2 perspective-1000">
                  <div className="relative w-full aspect-[1.586/1] rounded-[20px] overflow-hidden shadow-2xl transition-transform transform hover:scale-[1.02]">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#22042C] via-[#3B0E49] to-[#15021a] p-5 flex flex-col justify-between text-white">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                                <Logo showText={false} className="h-8" variant="white" />
                            </div>
                            <QrCode className="text-gold opacity-80" size={32} />
                        </div>
                        <div>
                            <div className="text-[10px] text-gold/80 mb-1">الاسم / Name</div>
                            <div className="text-[16px] font-bold mb-3 tracking-wide">{userData.fullName}</div>
                            <div className="flex justify-between items-end">
                                <div>
                                    <div className="text-[9px] text-gold/80 mb-0.5">رقم الهوية / ID</div>
                                    <div className="text-[12px] font-mono tracking-wider opacity-90">{userData.nationalId}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[9px] text-gold/80 mb-0.5">رقم الملف / File No</div>
                                    <div className="text-[14px] font-mono font-bold text-gold tracking-wider">{userData.fileNumber || 'RF-####-####'}</div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/10 to-transparent pointer-events-none"></div>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-center">
                    <button onClick={handleAddToWallet} disabled={addingToWallet || addedToWallet} className="bg-black text-white px-4 py-2.5 rounded-[12px] flex items-center gap-3 shadow-lg hover:bg-gray-900 active:scale-95 transition-all w-full justify-center border border-gray-800">
                       {addingToWallet ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                       ) : addedToWallet ? (
                          <div className="flex items-center gap-2 text-green-400 font-bold text-[12px]">
                             <CheckCircle2 size={16} /> تم الحفظ في المحفظة الرقمية
                          </div>
                       ) : (
                          <>
                            <svg viewBox="0 0 512 512" className="w-6 h-6 fill-current"><path d="M424 64H88C48.2 64 16 96.2 16 136v240c0 39.8 32.2 72 72 72h336c39.8 0 72-32.2 72-72V136c0-39.8-32.2-72-72-72zm-16.5 288c-12.2 0-22.1-9.9-22.1-22.1 0-12.2 9.9-22.1 22.1-22.1 12.2 0 22.1 9.9 22.1 22.1 0 12.2-9.9 22.1-22.1 22.1zm56.1-88c0 12.2-9.9 22.1-22.1 22.1-12.2 0-22.1-9.9-22.1-22.1 0-12.2 9.9-22.1 22.1-22.1 12.2 0 22.1 9.9 22.1 22.1zM88 112h336c13.2 0 24 10.8 24 24v40H64v-40c0-13.2 10.8-24 24-24z"/></svg>
                            <div className="flex flex-col items-start leading-none"><span className="text-[8px] uppercase font-bold text-gray-400">Add to</span><span className="text-[14px] font-bold font-sans">Apple Wallet</span></div>
                          </>
                       )}
                    </button>
                  </div>
               </div>

               {/* Personal Info */}
               <div className="bg-white dark:bg-[#12031a] rounded-[18px] border border-gold/20 p-5 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-[13px] font-bold text-gold flex items-center gap-2">
                        <User size={16} /> البيانات الشخصية
                    </h3>
                    {!isEditing ? (
                      <button onClick={() => setIsEditing(true)} className="text-[11px] text-muted hover:text-brand flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md">
                        <Edit size={12} /> تعديل
                      </button>
                    ) : (
                      <button onClick={handleSaveProfile} className="text-[11px] text-white bg-green-600 hover:bg-green-700 px-3 py-1 rounded-md flex items-center gap-1 font-bold shadow-sm">
                        <CheckCircle2 size={12} /> حفظ
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                       <label className="text-[10px] text-muted block mb-1.5">الاسم الثلاثي</label>
                       {isEditing ? (
                         <input type="text" value={userData.fullName} onChange={(e) => setUserData({...userData, fullName: e.target.value})} className="w-full p-2.5 rounded-[10px] border border-gray-200 text-[12px] focus:border-gold outline-none" />
                       ) : (
                         <div className="text-[13px] font-medium text-brand dark:text-white p-2 bg-gray-50 dark:bg-white/5 rounded-[10px] border border-gray-100 dark:border-white/5">{userData.fullName}</div>
                       )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-[10px] text-muted block mb-1.5">رقم الهوية</label>
                            <div className="text-[13px] font-medium text-brand dark:text-white font-mono p-2 bg-gray-50 dark:bg-white/5 rounded-[10px] border border-gray-100 dark:border-white/5 flex items-center gap-2 opacity-80 cursor-not-allowed">
                                <CreditCard size={12} /> {userData.nationalId}
                            </div>
                        </div>
                        <div>
                           <label className="text-[10px] text-muted block mb-1.5">رقم الجوال</label>
                           <div className="text-[13px] font-medium text-brand dark:text-white p-2 bg-gray-50 dark:bg-white/5 rounded-[10px] border border-gray-100 dark:border-white/5 dir-ltr text-right">{userData.mobile}</div>
                        </div>
                    </div>
                  </div>
               </div>

               <div className="bg-brand text-white rounded-[18px] p-5 shadow-lg border border-gold/30">
                  <h3 className="text-[13px] font-bold text-gold mb-3 flex items-center gap-2"><RefreshCw size={16} /> ملخص النشاط</h3>
                  <div className="grid grid-cols-2 gap-3">
                     <div className="bg-white/10 p-3 rounded-xl text-center border border-white/10">
                        <div className="text-[20px] font-extrabold text-gold">{requests.length}</div>
                        <div className="text-[10px] opacity-70">إجمالي الطلبات</div>
                     </div>
                     <div className="bg-white/10 p-3 rounded-xl text-center border border-white/10">
                        <div className="text-[20px] font-extrabold text-white">
                           {requests.filter(r => r.status === 'completed').length}
                        </div>
                        <div className="text-[10px] opacity-70">طلبات مكتملة</div>
                     </div>
                  </div>
               </div>
             </div>
           )}
        </div>

        <div className="p-4 border-t border-gray-100 dark:border-white/10 bg-white dark:bg-[#12031a]">
           <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 text-[12px] font-bold text-red-500 bg-red-50 dark:bg-red-900/20 py-3 rounded-[14px] hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
             <LogOut size={16} /> تسجيل الخروج من الملف
           </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
