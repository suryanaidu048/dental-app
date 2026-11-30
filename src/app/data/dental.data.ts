export interface Treatment {
  name: string;
  price: number;
  description: string;
  duration: string;
}

export const TREATMENTS: Treatment[] = [
  { name: 'Check-up & Hygiene', price: 650, description: 'Full check-up, clean and polish.', duration: '45 min' },
  { name: 'Teeth Whitening', price: 299, description: 'Professional whitening, up to 8 shades brighter.', duration: '60 min' },
  { name: 'Clear Aligners', price: 1800, description: 'Straighten teeth without braces.', duration: '12 months' },
  { name: 'Dental Implants', price: 2400, description: 'A permanent replacement tooth.', duration: 'From ₹2,400' },
];

export interface PricingPlan {
  name: string;
  price: string;
  per: string;
  features: string[];
  popular?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  { name: 'Essential', price: '₹650', per: 'one-off', features: ['Check-up & hygiene', 'X-rays included', 'Oral health plan'] },
  { name: 'Complete', price: '₹290', per: '/month', features: ['2 check-ups a year', '2 hygiene visits a year', '10% off treatments', 'Emergency cover'], popular: true },
  { name: 'Smile Design', price: '₹1,800', per: 'from', features: ['Clear aligners', 'Whitening included', 'Retainers included'] },
];

export interface Dentist {
  name: string;
  role: string;
  photo: string;
}

export const DENTISTS: Dentist[] = [
  { name: 'Dr Ananya Sharma', role: 'Principal Dentist', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop' },
  { name: 'Dr Rohan Mehta', role: 'Orthodontist · Aligners', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop' },
  { name: 'Dr Priya Nair', role: 'Hygienist & Therapist', photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=800&auto=format&fit=crop' },
];

export interface Testimonial {
  quote: string;
  name: string;
  treatment: string;
}

export const TESTIMONIALS: Testimonial[] = [
  { quote: 'I was terrified of dentists for 10 years. They explained everything first and I finally felt calm.', name: 'Sarah M.', treatment: 'Check-up & Hygiene' },
  { quote: 'Price was agreed before we started. No surprise bill at the end — that never happened before.', name: 'James K.', treatment: 'Clear Aligners' },
  { quote: 'Booked on Monday, seen on Wednesday. My aligners finished in 11 months and I love my smile.', name: 'Aisha R.', treatment: 'Clear Aligners' },
];