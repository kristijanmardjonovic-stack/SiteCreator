import { ProjectItem, ReviewItem, InquiryItem } from '../types';

const PROJECTS_STORAGE_KEY = 'web_dev_portfolio_projects_v1';
const REVIEWS_STORAGE_KEY = 'web_dev_portfolio_reviews_v1';
const INQUIRIES_STORAGE_KEY = 'web_dev_portfolio_inquiries_v1';

export function getStoredProjects(): ProjectItem[] {
  try {
    const data = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!data) return []; // Empty default as requested!
    return JSON.parse(data);
  } catch (err) {
    console.error('Error loading projects from storage:', err);
    return [];
  }
}

export function saveProjects(projects: ProjectItem[]): void {
  try {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
  } catch (err) {
    console.error('Error saving projects to storage:', err);
  }
}

export function getStoredReviews(): ReviewItem[] {
  try {
    const data = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!data) return []; // Empty default as requested!
    return JSON.parse(data);
  } catch (err) {
    console.error('Error loading reviews from storage:', err);
    return [];
  }
}

export function saveReviews(reviews: ReviewItem[]): void {
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
  } catch (err) {
    console.error('Error saving reviews to storage:', err);
  }
}

export function getStoredInquiries(): InquiryItem[] {
  try {
    const data = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (err) {
    console.error('Error loading inquiries from storage:', err);
    return [];
  }
}

export function saveInquiries(inquiries: InquiryItem[]): void {
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
  } catch (err) {
    console.error('Error saving inquiries to storage:', err);
  }
}

export function addInquiry(inquiryData: Omit<InquiryItem, 'id' | 'createdAt' | 'status'>): InquiryItem {
  const inquiries = getStoredInquiries();
  const newInquiry: InquiryItem = {
    ...inquiryData,
    id: 'inq_' + Date.now(),
    createdAt: new Date().toLocaleString('sr-RS', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    status: 'novi'
  };
  const updated = [newInquiry, ...inquiries];
  saveInquiries(updated);
  return newInquiry;
}
