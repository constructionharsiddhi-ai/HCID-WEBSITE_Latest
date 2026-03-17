
export interface Service {
  id: number;
  title: string;
  shortDescription: string;
  longDescription: string;
  imageUrl: string;
  priceRange?: string;
  relatedProjectIds?: number[];
  gallery?: string[];
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  details: string[];
  gallery: string[];
}

export interface Article {
  id: number;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}

export interface TeamMember {
  id: number;
  name: string;
  position: string;
  imageUrl: string;
  bio: string;
}

export interface JobOpening {
    id: number;
    title: string;
    location: string;
    description: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  clientName: string;
  company: string;
}

export interface Associate {
  id: number;
  name: string;
}
