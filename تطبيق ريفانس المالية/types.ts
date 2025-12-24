
export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  tags: string;
  link: string;
}

export interface StatItem {
  value: number;
  label: string;
  suffix?: string;
}

export type RequestStatus = 'pending' | 'processing' | 'contacted' | 'completed' | 'rejected';

export interface CustomerRequest {
  id: string;
  userId: string;
  userName: string;
  type: string;
  subType: string;
  date: string;
  status: RequestStatus;
  description: string;
  amount?: string;
}

export interface UserProduct {
  id: number;
  type: string;
  amount: string;
}

export interface UserDocument {
  id: number;
  type: string;
  fileName: string;
  date: string;
}

export interface UserProfile {
  fullName: string;
  nationalId: string;
  mobile: string;
  fileNumber?: string;
  email?: string;
  jobStatus?: string;
  salary?: number;
  joinDate: string;
  serviceType?: string;
  age?: string;
  region?: string;
  city?: string;
  bank?: string;
  products?: UserProduct[];
  documents?: UserDocument[];
}

// Added PerformanceItem interface for Performance component
export interface PerformanceItem {
  label: string;
  value: number;
  displayValue: string;
}

// Added FAQItem interface for FAQ component
export interface FAQItem {
  question: string;
  answer: string;
}

// Added ProductItem interface for Products and CheckoutModal components
export interface ProductItem {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  recommended?: boolean;
}
