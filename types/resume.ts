export type Profile = {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedinUrl?: string;
  summary: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export type Education = {
  id: string;
  course: string;
  institution: string;
  period: string;
  status?: string;
  details?: string[];
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
};

export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  id: string;
  title: string;
  context: string;
  year?: string;
  description: string;
  tech: string[];
  links?: ProjectLink[];
};

export type ResumeData = {
  profile: Profile;
  skills: SkillGroup[];
  academic: Education[];
  professional: Experience[];
  projects: Project[];
  certifications: Education[];
};
