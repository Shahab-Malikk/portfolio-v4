import type { Skill } from "@/types";

export const skills: Skill[] = [
  // Frontend
  { name: "HTML5", category: "frontend", icon: "html5" },
  { name: "CSS3", category: "frontend", icon: "css3" },
  { name: "Sass", category: "frontend", icon: "sass" },
  { name: "JavaScript", category: "frontend", icon: "javascript" },
  { name: "TypeScript", category: "frontend", icon: "typescript" },
  { name: "Tailwind CSS", category: "frontend", icon: "tailwindcss" },
  { name: "Bootstrap", category: "frontend", icon: "bootstrap" },

  // Frameworks
  { name: "React.js", category: "frameworks", icon: "react" },
  { name: "Next.js", category: "frameworks", icon: "nextjs" },
  { name: "Vue.js", category: "frameworks", icon: "vuejs" },
  { name: "Nuxt.js", category: "frameworks", icon: "nuxt" },
  { name: "React Native", category: "frameworks", icon: "react" },

  // Mobile
  { name: "Flutter", category: "mobile", icon: "flutter" },
  { name: "Dart", category: "mobile", icon: "dart" },

  // Backend
  { name: "Node.js", category: "backend", icon: "nodejs" },
  { name: "Firebase", category: "backend", icon: "firebase" },
  { name: "AWS", category: "backend", icon: "aws" },

  // Tools
  { name: "Git/GitHub", category: "tools", icon: "github" },
  { name: "Figma", category: "tools", icon: "figma" },
];

export const skillCategories = [
  { key: "frontend", label: "Frontend" },
  { key: "frameworks", label: "Frameworks" },
  { key: "mobile", label: "Mobile" },
  { key: "backend", label: "Backend & Cloud" },
  { key: "tools", label: "Tools" },
] as const;
