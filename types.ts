import type { ComponentType } from 'react';
import { Timestamp } from "firebase/firestore";

export interface CustomField {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'date' | 'textarea';
  rows?: number;
}

export type ServiceViewType = 'standard' | 'drafting' | 'review';

export interface Category {
  id: string;
  name: { [key: string]: string }; // e.g., { en: 'Research', ar: 'بحث' }
  active: boolean;
}

export interface AiService {
  id: string;
  title: string; // Localized string
  description: string; // Localized string
  categoryId: string;
  categoryName: string; 
  icon: ComponentType<{ className?: string }>;
  systemPrompt: string; // Localized string
  placeholder: string; // Localized string
  model: 'gemini-2.5-pro' | 'gemini-2.5-flash';
  allowFileUpload?: boolean;
  customFields?: CustomField[];
  viewType?: ServiceViewType;
}

export interface AiServiceFromDB {
  id:string;
  title: { [key: string]: string };
  description: { [key: string]: string };
  categoryId: string;
  icon: string;
  systemPrompt: { [key: string]: string };
  placeholder: { [key: string]: string };
  model: 'gemini-2.5-pro' | 'gemini-2.5-flash';
  allowFileUpload?: boolean;
  customFields?: CustomField[];
  viewType?: ServiceViewType;
}

export interface ChatMessage {
    role: 'user' | 'model';
    content: string;
}

export interface GeneratedArticle {
    id: string;
    userId: string;
    serviceId: string;
    serviceTitle: string;
    prompt: string;
    response: string;
    createdAt: Date;
}