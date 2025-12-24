
import React, { useState, useEffect } from 'react';
import { ApiService } from '../services/api';
import { CustomerRequest, RequestStatus } from '../types';
import { X, CheckCircle, Clock, PhoneCall, CheckCircle2, AlertCircle, Filter, Download, Search, RefreshCw } from 'lucide-react';
import { Button } from './Shared';

const AdminDashboard: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [requests, setRequests] = useState<CustomerRequest[]>([]);
  const [filter, setFilter] = useState<RequestStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const loadRequests = () => {
    setRequests(ApiService.getAllRequests());
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleUpdateStatus = (id: string, status: RequestStatus) => {
    ApiService.updateRequestStatus(id, status);
    loadRequests();
  };

  const filteredRequests = requests.filter(r => {
    const matchesFilter = filter === 'all' || r.status === filter;
    const matchesSearch = r.userName.includes(searchTerm) || r.id.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  const getStatusConfig = (status: RequestStatus) => {
    switch(status) {
      case 'pending': return { label: 'جديد', color: 'text-amber-600 bg-amber-50 border-amber-100', icon: <Clock size={14} /> };
      case 'processing': return { label: 'تحت الدراسة', color: 'text-blue-600 bg-blue-50 border-blue-100', icon: <RefreshCw size={14} className="animate-spin" /> };
      case 'contacted': return { label: 'تم التواصل', color: 'text-purple-600 bg-purple-50 border-purple-100', icon: <PhoneCall size={14} /> };
      case 'completed': return { label: 'مكتمل', color: 'text-green-600 bg-green-50 border-green-100', icon: <CheckCircle2 size={14} /> };
      case 'rejected': return { label: 'مرفوض', color: 'text-red-600 bg-red-50 border-red-100', icon: <AlertCircle size={14} /> };
      default: return { label: status, color: 'text-gray-600 bg-gray-50 border-gray-100', icon: <Clock size={14} /> };
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-page dark:bg-[#06010a] flex flex-col animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-brand text-white p-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold border border-gold/30">
              <CheckCircle size={24} />
           </div>
           <div>
              <h1 className="text-[16px] font-extrabold text-gold">نظام إدارة الطلبات (ريفانس CRM)</h1>
              <p className="text-[10px] opacity-70">محاكاة لوحدة التحكم المركزية للبيانات</p>
           </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white dark:bg-[#12031a] p-4 border-b border-gold/10 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <input 
            type="text" 
            placeholder="بحث باسم العميل أو رقم الطلب..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl py-2 pr-10 pl-4 text-[13px] outline-none focus:border-gold"
          />
        </div>
        <div className="flex items-center gap-2">
           <Filter size={16} className="text-gold" />
           <select 
             value={filter}
             onChange={(e) => setFilter(e.target.value as any)}
             className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-3 text-[12px] outline-none"
           >
             <option value="all">جميع الحالات</option>
             <option value="pending">جديد</option>
             <option value="processing">تحت الدراسة</option>
             <option value="contacted">تم التواصل</option>
             <option value="completed">مكتمل</option>
             <option value="rejected">مرفوض</option>
           </select>
        </div>
        <Button variant="outline" className="h-9 px-4 gap-2 text-[11px]">
          <Download size={14} />
          تصدير Excel
        </Button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {filteredRequests.length > 0 ? filteredRequests.map((req) => {
          const config = getStatusConfig(req.status);
          return (
            <div key={req.id} className="bg-white dark:bg-[#12031a] rounded-[20px] border border-gold/10 p-4 shadow-sm hover:border-gold/30 transition-all">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-3">
                   <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center justify-center text-brand dark:text-gold border border-gray-100 dark:border-white/10">
                      <Search size={20} />
                   </div>
                   <div>
                      <h3 className="text-[14px] font-extrabold text-brand dark:text-white">{req.userName}</h3>
                      <div className="text-[10px] text-muted flex items-center gap-2 mt-0.5">
                        <span className="font-mono bg-gold/10 text-brand dark:text-gold px-1.5 py-0.5 rounded">{req.id}</span>
                        <span>{req.type} - {req.subType}</span>
                      </div>
                   </div>
                </div>
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold ${config.color}`}>
                   {config.icon}
                   {config.label}
                </div>
              </div>
              
              <div className="text-[12px] text-gray-600 dark:text-gray-400 mb-4 bg-gray-50 dark:bg-white/5 p-3 rounded-xl line-clamp-2">
                {req.description || 'لا يوجد تفاصيل إضافية'}
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100 dark:border-white/5">
                <span className="text-[10px] text-muted font-bold ml-auto">{req.date}</span>
                <button onClick={() => handleUpdateStatus(req.id, 'processing')} className="text-[10px] bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 font-bold transition-colors">تحويل للمراجعة</button>
                <button onClick={() => handleUpdateStatus(req.id, 'contacted')} className="text-[10px] bg-purple-50 text-purple-600 px-3 py-1.5 rounded-lg hover:bg-purple-100 font-bold transition-colors">تم التواصل</button>
                <button onClick={() => handleUpdateStatus(req.id, 'completed')} className="text-[10px] bg-green-50 text-green-600 px-3 py-1.5 rounded-lg hover:bg-green-100 font-bold transition-colors">اعتماد وإكمال</button>
                <button onClick={() => handleUpdateStatus(req.id, 'rejected')} className="text-[10px] bg-red-50 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-100 font-bold transition-colors">رفض</button>
              </div>
            </div>
          );
        }) : (
          <div className="flex flex-col items-center justify-center py-20 text-muted opacity-30">
             <AlertCircle size={60} className="mb-4" />
             <p className="text-[16px] font-bold">لا توجد طلبات مطابقة للمعايير</p>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="bg-gray-100 dark:bg-black p-3 text-center border-t border-gold/10">
         <p className="text-[10px] text-muted">إجمالي الطلبات في قاعدة البيانات: {requests.length}</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
