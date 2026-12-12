export interface StoreInfo {
  name: string;
  accentName: string;
  logo: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  instagramHandle: string;
  instagramUrl: string;
}

export interface ThemeColors {
  primary: string;
  primaryHover: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
}

export interface HeroSectionData {
  badge: string;
  title: string;
  titleAccent: string;
  description: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  heroImage: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  badge?: string;
  whatsappMessage: string;
}

export interface AboutSectionData {
  title: string;
  description: string;
  image: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
}

export interface TestimonialsSectionConfig {
  enabled: boolean;
  subtitle: string;
  title: string;
}

export interface TestimonialItem {
  id: string;
  type: "text" | "screenshot";
  name: string;
  role: string;
  quote: string;
  image?: string;
  rating: number;
}

export interface ContactInfo {
  address: string;
  serviceArea: string;
  hours: string;
  mapEmbedUrl: string;
  mapUrl: string;
}

export interface SiteData {
  store: StoreInfo;
  theme: ThemeColors;
  hero: HeroSectionData;
  catalog: ProductItem[];
  about: AboutSectionData;
  features: FeatureItem[];
  testimonialsSection: TestimonialsSectionConfig;
  testimonials: TestimonialItem[];
  contact: ContactInfo;
}
