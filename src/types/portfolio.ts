export interface HeroData {
  status: string;
  eyebrow: string;
  headlineLine1: string;
  headlineHighlight: string;
  headlineLine2: string;
  description: string;
  photoUrl: string;
  photoAlt: string;
  photoName: string;
  photoTagline: string;
}

export interface FocusItem {
  title: string;
  description: string;
}

export interface AboutData {
  eyebrow: string;
  title: string;
  intro: string;
  profileParagraph1: string;
  profileParagraph2: string;
  focusItems: FocusItem[];
}

export interface ExperienceItem {
  id: string;
  date: string;
  organization: string;
  role: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  badgeTitle: string;
  badgeSubtitle: string;
  meta: string;
  title: string;
  summary: string;
  role: string;
  responsibility: string;
  challenge: string;
  approach: string;
  imageUrl?: string;
}

export interface OrganizationItem {
  id: string;
  date: string;
  organization: string;
  role: string;
  description: string;
}

export interface CapstoneStep {
  title: string;
  description: string;
}

export interface CapstoneData {
  eyebrow: string;
  title: string;
  subtitle: string;
  objective: string;
  components: string[];
  steps: CapstoneStep[];
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  program: string;
  gpa?: string;
  mapUrl: string;
  mapLabel: string;
  logoUrl?: string;
}

export interface CertificateItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  meta: string;
  detail: string;
  imageUrl?: string;
  documentUrl?: string;
}

export interface GalleryItem {
  id: string;
  caption: string;
  alt: string;
  imageUrl?: string;
}

export interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url?: string;
  buttonLabel?: string;
  placeholderText?: string;
}

export interface InstagramItem {
  id: string;
  title: string;
  caption: string;
  url: string;
  coverUrl?: string;
}

export interface ContactData {
  eyebrow: string;
  title: string;
  intro: string;
  email: string;
  whatsappUrl: string;
  whatsappLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  instagramUrl: string;
  instagramLabel: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  experiences: ExperienceItem[];
  skillGroups: SkillGroup[];
  personalSkills: string[];
  projects: ProjectItem[];
  organizations: OrganizationItem[];
  capstone: CapstoneData;
  educations: EducationItem[];
  certificates: CertificateItem[];
  gallery: GalleryItem[];
  links: LinkItem[];
  instagram: InstagramItem[];
  contact: ContactData;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

