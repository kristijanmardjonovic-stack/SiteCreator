export type ServiceCategory = 'restoran' | 'apartman' | 'mali_biznis' | 'kucni_biznis' | 'drugo';

export interface PricingPackage {
  id: string;
  title: string;
  subtitle: string;
  category: ServiceCategory;
  priceDisplay: string;
  minPrice: number;
  maxPrice: number;
  popular?: boolean;
  features: string[];
  recommendedFor: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  description: string;
  imageUrl?: string;
  liveUrl?: string;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  businessName?: string;
  serviceType?: string;
  rating: number; // 1 to 5
  comment: string;
  createdAt: string;
  verified?: boolean;
}

export interface InquiryItem {
  id: string;
  name: string;
  phone: string;
  serviceType: string;
  message: string;
  createdAt: string;
  status: 'novi' | 'odgovoreno' | 'arhivirano';
  paymentDetails?: {
    amount: number;
    transactionId: string;
    cardBrand: string;
    paidAt: string;
  };
}

export interface EstimateSelection {
  serviceType: ServiceCategory;
  pagesCount: number;
  hasMultiLanguage: boolean;
  hasQrCode: boolean;
  hasBookingForm: boolean;
  hasDomainHelp: boolean;
  isUrgent: boolean;
}
