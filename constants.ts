
import { Project, PricingTier, Product, ProcessStep, ServiceCategory, Marketplace, SocialLink, Testimonial } from './types';
import { Smartphone, Layout, ShieldCheck, Code2, Youtube, Facebook, Mail, MessageCircle, Linkedin, Github, Globe } from 'lucide-react';

export const MARKETPLACES: Marketplace[] = [
  { name: 'Fiverr', url: '#', color: '#1dbf73' },
  { name: 'Upwork', url: '#', color: '#6fda44' },
  { name: 'Kwork', url: '#', color: '#40c057' },
  { name: 'PeoplePerHour', url: '#', color: '#ff8c00' },
  { name: 'LinkedIn', url: '#', color: '#0077b5' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: 'James T.', platform: 'Fiverr', text: 'Handled my Google Play testing perfectly. My app was approved for production in exactly 14 days!', rating: 5 },
  { id: 't2', name: 'Sarah K.', platform: 'Upwork', text: 'The SaaS dashboard CodeWeve built is incredibly fast. Next.js and Tailwind were the perfect choice.', rating: 5 },
  { id: 't3', name: 'Michael R.', platform: 'LinkedIn', text: 'Highly professional app development. Their React Native expertise saved us months of work.', rating: 5 },
  { id: 't4', name: 'Elena G.', platform: 'Kwork', text: 'The 20-tester requirement was a nightmare until I found them. Zero stress release.', rating: 5 },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'WhatsApp', url: 'https://wa.me/yournumber', icon: MessageCircle, color: '#25d366' },
  { platform: 'Email', url: 'mailto:hello@codeweve.com', icon: Mail, color: '#ea4335' },
  { platform: 'Facebook', url: '#', icon: Facebook, color: '#1877f2' },
  { platform: 'YouTube', url: '#', icon: Youtube, color: '#ff0000' },
  { platform: 'LinkedIn', url: '#', icon: Linkedin, color: '#0077b5' },
  { platform: 'GitHub', url: '#', icon: Github, color: '#333' },
];

export const PROJECTS: Project[] = [
  { 
    id: '1', 
    title: 'Pulse Fitness App', 
    category: 'Apps', 
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800', 
    span: 'large',
    tech: ['React Native', 'Firebase', 'Redux'],
    outcome: '50k+ Downloads, 4.8 Star Rating'
  },
  { 
    id: '2', 
    title: 'Google Play Testing Batch #204', 
    category: 'Testing', 
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800', 
    span: 'tall',
    tech: ['Play Console', 'QA Testing'],
    outcome: '100% Production Approval'
  },
  { 
    id: '3', 
    title: 'Zenith SaaS Admin', 
    category: 'SaaS', 
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', 
    span: 'wide',
    tech: ['Next.js', 'Prisma', 'PostgreSQL'],
    outcome: 'Enterprise-grade Scalability'
  },
  { 
    id: '4', 
    title: 'CryptoScan Wallet', 
    category: 'Apps', 
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800', 
    span: 'normal',
    tech: ['Flutter', 'Solidity'],
    outcome: 'Secure Biometric Auth'
  },
  { 
    id: '5', 
    title: 'Node Portfolio API', 
    category: 'Web', 
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800', 
    span: 'normal',
    tech: ['Node.js', 'Express', 'JWT'],
    outcome: '99.9% Uptime SLA'
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'testing',
    label: 'Testing Services',
    icon: ShieldCheck,
    title: 'Google Play Closed Testing',
    description: 'The industry gold standard for bypassing the 14-day / 20-tester requirement. 200+ successful releases with zero fails.',
    skills: ['Google Play Console', '14-Day Monitoring', '20 Real Devices', 'Internal Tracks', 'Feedback Reports', 'Policy Compliance', 'Daily Activity'],
    highlights: ['200+ Orders Completed', '100% Approval Rate', 'Global Tester Pool']
  },
  {
    id: 'app-dev',
    label: 'App Development',
    icon: Smartphone,
    title: 'High-Performance Mobile Solutions',
    description: 'Specializing in cross-platform and native mobile architectures that prioritize user experience and fluid performance.',
    skills: ['React Native', 'Flutter', 'Swift / Kotlin', 'Firebase Auth', 'Push Notifications', 'Expo', 'Mobile Security'],
    highlights: ['iOS & Android deployment', 'Custom UI/UX', 'API Integration']
  },
  {
    id: 'saas-dev',
    label: 'SaaS Development',
    icon: Layout,
    title: 'Scalable Software as a Service',
    description: 'Building multi-tenant platforms with robust backends and optimized frontend dashboards for modern businesses.',
    skills: ['Next.js 15', 'TypeScript', 'Stripe Connect', 'PostgreSQL / Prisma', 'Clerk Auth', 'Microservices', 'Vercel Deployment'],
    highlights: ['Subscription Systems', 'Admin Panels', 'Cloud Infrastructure']
  },
  {
    id: 'web-dev',
    label: 'Web & Backend',
    icon: Code2,
    title: 'Full-Stack Web Ecosystems',
    description: 'Crafting powerful web applications and API backends using the most modern and efficient programming languages.',
    skills: ['Node.js (Express)', 'React.js', 'Python (FastAPI)', 'Django', 'MongoDB', 'Redis', 'Docker'],
    highlights: ['RESTful APIs', 'Real-time Systems', 'SEO Optimized']
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Closed Testing',
    price: '$149',
    description: 'The standard 20-tester / 14-day requirement handled for you.',
    features: ['20 Genuine Testers', '14 Days Continuous Access', 'App Console Feedback', 'Policy Compliance Check', 'Guaranteed Production Access'],
  },
  {
    name: 'Pro App Dev',
    price: '$2,999',
    description: 'Custom mobile application from scratch to store.',
    features: ['Cross-platform (iOS/Android)', 'Modern UI Design', 'Backend Integration', 'Store Submission', 'Closed Testing Included'],
    recommended: true,
  },
  {
    name: 'Full SaaS',
    price: 'Custom',
    description: 'End-to-end multi-tenant platform development.',
    features: ['Next.js Architecture', 'Stripe Payments', 'User Dashboard', 'Admin Panel', 'Priority Cloud Setup'],
  },
];

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'App Starter Kit', price: 99, tags: ['React Native'], tech: ['Expo', 'TS'], image: 'https://picsum.photos/400/250?random=10' },
  { id: 'p2', name: 'SaaS Boilerplate', price: 149, tags: ['Next.js'], tech: ['Tailwind', 'Prisma'], image: 'https://picsum.photos/400/250?random=11' },
  { id: 'p3', name: 'Testing Report Template', price: 29, tags: ['QA'], tech: ['PDF', 'Excel'], image: 'https://picsum.photos/400/250?random=12' },
  { id: 'p4', name: 'Mobile UI Library', price: 59, tags: ['Design'], tech: ['Figma', 'React'], image: 'https://picsum.photos/400/250?random=13' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'Consultation', description: 'Defining your app roadmap and testing requirements.', icon: '🤝' },
  { number: '02', title: 'Architecture', description: 'Designing robust SaaS and Mobile structures.', icon: '🏗️' },
  { number: '03', title: 'Development', description: 'Building with high-performance code standards.', icon: '💻' },
  { number: '04', title: 'Testing & Launch', description: 'Executing closed testing and production release.', icon: '🏁' },
];
