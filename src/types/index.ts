export interface Advisor {
  id: string;
  name: string;
  title: string;
  photo: string;
  email: string;
  phone: string;
  specialties: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  content: string;
  rating: number;
  service: string;
}

export interface Quote {
  id: string;
  text: string;
  author: string;
}

export interface ConsultationFormData {
  name: string;
  email: string;
  phone: string;
  preferredService: string;
  message?: string;
}