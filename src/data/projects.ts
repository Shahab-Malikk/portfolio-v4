import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Mgreens — IoT Dashboard",
    slug: "mgreens",
    description:
      "IoT-based user dashboard for monitoring and managing smart green solutions. Built during internship at MRS Technologies with a focus on real-time data visualization and responsive design.",
    thumbnail: "/images/projects/mgreens.jpg",
    technologies: ["React.js", "Tailwind CSS", "AWS"],
    liveUrl: "https://portal.m-greens.com",
    githubUrl: "https://github.com/Shahab-Malikk",
    featured: true,
  },
  {
    title: "Common People",
    slug: "common-people",
    description:
      "Multi-page website with smooth animations and eye-catching design. Built as a freelance project using Nuxt.js with a focus on performance and user experience.",
    thumbnail: "/images/projects/common-people.jpg",
    technologies: ["Nuxt.js", "Vue.js", "Sass"],
    liveUrl: "https://dev.wearecommon.xyz",
    githubUrl: "https://github.com/Shahab-Malikk",
    featured: true,
  },
  {
    title: "WOW Blogs",
    slug: "wow-blogs",
    description:
      "Full-featured single page blogging application covering core Vue.js concepts including state management, routing, and component composition.",
    thumbnail: "/images/projects/wow-blogs.jpg",
    technologies: ["Vue.js", "CSS"],
    liveUrl: "https://wowblogs.netlify.app",
    githubUrl: "https://github.com/Shahab-Malikk/WOW-Blogs",
    featured: false,
  },
  {
    title: "Fit Buddy",
    slug: "fit-buddy",
    description:
      "Mobile fitness application with BMI calculator and calorie tracking features. Built with React Native and Firebase for real-time data synchronization.",
    thumbnail: "/images/projects/fit-buddy.jpg",
    technologies: ["React Native", "Tailwind CSS", "Firebase"],
    githubUrl: "https://github.com/Shahab-Malikk",
    featured: false,
  },
  {
    title: "Word Scramble Game",
    slug: "word-scramble",
    description:
      "Interactive word guessing game built with Vue.js. Features randomized words, score tracking, and a clean minimal interface.",
    thumbnail: "/images/projects/word-scramble.jpg",
    technologies: ["Vue.js", "CSS"],
    liveUrl: "https://word-scramble-v2.netlify.app",
    githubUrl: "https://github.com/Shahab-Malikk/Word-Scramble-Game-Vue.js",
    featured: false,
  },
  {
    title: "Dog Boarding Landing Page",
    slug: "dog-boarding",
    description:
      "Responsive landing page for a dog boarding service. Focused on clean design, Sass architecture, and smooth interactions.",
    thumbnail: "/images/projects/dog-boarding.jpg",
    technologies: ["HTML", "CSS", "Sass", "JavaScript"],
    liveUrl: "https://dog-boarding.netlify.app",
    githubUrl: "https://github.com/Shahab-Malikk",
    featured: false,
  },
];
