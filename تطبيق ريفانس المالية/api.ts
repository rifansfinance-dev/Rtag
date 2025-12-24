
import { CustomerRequest, RequestStatus } from '../types';

const STORAGE_KEY = 'rifans_requests';

export const ApiService = {
  // محاكاة إرسال لـ Web3Forms وحفظ في قاعدة البيانات المحلية
  async submitRequest(data: any) {
    // 1. إرسال لـ Web3Forms (Email)
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value as string);
      });
      formData.append("access_key", "0932dd66-854a-41aa-8b0e-c372589bd60a");
      
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
    } catch (e) {
      console.error("Web3Forms failed", e);
    }

    // 2. حفظ في قاعدة البيانات المحلية (Sub-database)
    const requests = this.getAllRequests();
    const newRequest: CustomerRequest = {
      id: data.requestId || `RF-${Math.floor(Math.random()*100000)}`,
      userId: data.nationalId || 'guest',
      userName: data.fullName || data.name || 'عميل ريفانس',
      type: data.Service_Category || 'خدمة عامة',
      subType: data.Sub_Service || '',
      date: new Date().toLocaleDateString('ar-SA'),
      status: 'pending',
      description: data.summary || data.message || '',
      amount: data.productsTotal || ''
    };
    
    requests.unshift(newRequest);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    return newRequest;
  },

  getAllRequests(): CustomerRequest[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  getUserRequests(nationalId: string): CustomerRequest[] {
    return this.getAllRequests().filter(r => r.userId === nationalId);
  },

  updateRequestStatus(requestId: string, status: RequestStatus) {
    const requests = this.getAllRequests();
    const updated = requests.map(r => r.id === requestId ? { ...r, status } : r);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
};
