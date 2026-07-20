export interface Education {
  degree: string;
  institution: string;
  duration: string;
  location: string;
  specialization?: string;
  gpa?: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  duration: string;
  location: string;
  highlights: string[];
}

export interface Project {
  title: string;
  techStack: string[];
  description: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  isDevelopment?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  education: Education[];
  experience: WorkExperience[];
  projects: Project[];
  skills: SkillCategory[];
  platforms: string[];
}
