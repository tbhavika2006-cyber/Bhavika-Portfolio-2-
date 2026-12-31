export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI / ML' | 'Full-Stack' | 'IoT & Cloud' | 'Web App';
  technologies: string[];
  description: string;
  extendedDetails: string[];
  impactPoints: string[];
  image: string;
  featured?: boolean;
  demoType: 'waste-classifier' | 'ocean-telemetry' | 'transit-tracker' | 'pet-companion';
  githubUrl?: string;
  liveUrl?: string;
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  collaboration?: string;
  period: string;
  location: string;
  badge: string;
  description: string;
  achievements: string[];
  skillsGained: string[];
  certificateTitle?: string;
  logoInitials?: string;
  gradient?: string;
  initialsColor?: string;
  certificateId?: string;
  pdfUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
  field?: string;
  description?: string;
}

export interface SkillItem {
  name: string;
  category: 'PROGRAMMING & CORE' | 'AI / ML & TOOLS';
  level: number; // 0 - 100
  iconName: string;
  description: string;
  tags: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  badgeColor: string;
  skills: string[];
  description: string;
  certificateId?: string;
  pdfUrl?: string;
  logoInitials?: string;
  gradient?: string;
}

export interface Achievement {
  id: string;
  category: string;
  title: string;
  description: string;
  role: string;
  iconName: string;
}
