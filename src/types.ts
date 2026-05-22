export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  type: 'buy' | 'rent';
  category: 'residential' | 'commercial';
  image: string;
  beds?: number;
  baths?: number;
  area?: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  titleSecondary?: string;
  description: string;
  image: string;
  icon?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  date: string;
  image: string;
  content: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'management' | 'investment' | 'sales';
}
