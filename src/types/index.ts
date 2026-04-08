export interface Skill {
  name: string;
  category: "frontend" | "frameworks" | "mobile" | "backend" | "tools";
  icon: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
  type: "full-time" | "internship" | "freelance" | "leadership";
}

export interface Project {
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Testimonial {
  name: string;
  country: string;
  rating: number;
  text: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  roles: string[];
  tagline: string;
  bio: string[];
  email: string;
  education: string;
  location: string;
  resumeUrl: string;
  socialLinks: SocialLink[];
  stats: { label: string; value: string }[];
}

export interface NavItem {
  label: string;
  href: string;
}
