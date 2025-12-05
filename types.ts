export interface CaseStudy {
  id: number;
  company: string;
  logo: string;
  image: string;
  title: string;
  description: string;
  link: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  image: string;
}
