import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const CONTACT_INFO = {
  phone: '(888) 287-3726',
  email: 'info@curebridgercm.com',
  address: '1000 N West St, Suite 1200, Wilmington, DE 19801',
  linkedin: 'https://www.linkedin.com/company/cure-bridge-rcm',
  twitter: 'https://twitter.com/CureBridgeRCM',
  facebook: 'https://www.facebook.com/CureBridgeRCM',
};

export const NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Specialties', href: '/specialties' },
  { name: 'Why Cure Bridge', href: '/why-cure-bridge' },
  { name: 'Features', href: '/features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Resources', href: '/resources' },
];

export const FOOTER_LINKS = {
  solutions: [
    { name: 'Revenue Cycle Management', href: '/solutions' },
    { name: 'Medical Credentialing', href: '/credentialing' },
    { name: 'Denial Management', href: '/solutions' },
    { name: 'AR Recovery', href: '/solutions' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
    { name: 'Support', href: '/support' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'HIPAA Compliance', href: '/privacy' },
  ],
};

export const SPECIALTIES = [
  { name: 'OBGYN / Gynecology', icon: 'Stethoscope' },
  { name: 'Psychiatry', icon: 'Brain' },
  { name: 'Mental Health', icon: 'HeartPulse' },
  { name: 'Dental', icon: 'Activity' },
  { name: 'Family Medicine', icon: 'Users' },
  { name: 'Physical Therapy', icon: 'Accessibility' },
];
