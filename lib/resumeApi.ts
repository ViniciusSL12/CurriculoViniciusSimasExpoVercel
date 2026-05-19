import { ResumeData } from '@/types/resume';

const ERROR_MESSAGE = 'ERRO AO SE COMUNICAR COM O SERVIDOR, CONTATE O ADMINISTRADOR.';

const errorResume: ResumeData = {
  profile: {
    name: ERROR_MESSAGE,
    title: ERROR_MESSAGE,
    location: ERROR_MESSAGE,
    email: ERROR_MESSAGE,
    linkedinUrl: '',
    summary: ERROR_MESSAGE,
  },
  skills: [
    {
      id: 'error-skills',
      title: ERROR_MESSAGE,
      items: [ERROR_MESSAGE],
    },
  ],
  academic: [
    {
      id: 'error-academic',
      course: ERROR_MESSAGE,
      institution: ERROR_MESSAGE,
      period: ERROR_MESSAGE,
      status: ERROR_MESSAGE,
    },
  ],
  professional: [
    {
      id: 'error-professional',
      role: ERROR_MESSAGE,
      company: ERROR_MESSAGE,
      period: ERROR_MESSAGE,
      location: ERROR_MESSAGE,
      highlights: [ERROR_MESSAGE],
    },
  ],
  projects: [
    {
      id: 'error-projects',
      title: ERROR_MESSAGE,
      context: ERROR_MESSAGE,
      year: ERROR_MESSAGE,
      description: ERROR_MESSAGE,
      tech: [ERROR_MESSAGE],
    },
  ],
  certifications: [
    {
      id: 'error-certifications',
      course: ERROR_MESSAGE,
      institution: ERROR_MESSAGE,
      period: ERROR_MESSAGE,
      details: [ERROR_MESSAGE],
    },
  ],
};

type VercelProfile = {
  id?: number | string;
  full_name?: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  website?: string | null;
  linkedin?: string | null;
  github?: string | null;
  bio?: string;
};

type VercelExperience = {
  id?: number | string;
  role?: string;
  company?: string;
  location?: string;
  start_date?: string | null;
  end_date?: string | null;
  is_current?: boolean;
  description?: string;
};

type VercelEducation = {
  id?: number | string;
  course?: string;
  degree?: string;
  institution?: string;
  school?: string;
  start_date?: string | null;
  end_date?: string | null;
  is_current?: boolean;
  description?: string;
  status?: string;
};

type VercelSkill = {
  id?: number | string;
  name?: string;
  category_name?: string | null;
  level?: number | string;
};

type VercelProject = {
  id?: number | string;
  name?: string;
  title?: string;
  description?: string;
  url?: string | null;
  repository_url?: string | null;
  github?: string | null;
  demo_url?: string | null;
  tech_stack?: string[] | string | null;
  technologies?: string[] | string | null;
  year?: string | number | null;
};

type VercelCertificate = {
  id?: number | string;
  name?: string;
  title?: string;
  course?: string;
  institution?: string;
  issuer?: string;
  issue_date?: string | null;
  expiration_date?: string | null;
  description?: string;
};

const isResumeData = (value: unknown): value is ResumeData => {
  return Boolean(value && typeof value === 'object' && 'profile' in value);
};

const getYear = (value?: string | null) => {
  if (!value) {
    return '';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return String(date.getFullYear());
};

const getPeriod = (start?: string | null, end?: string | null, isCurrent?: boolean) => {
  const startYear = getYear(start);
  const endYear = isCurrent ? 'Atual' : getYear(end);

  if (startYear && endYear) {
    return `${startYear} - ${endYear}`;
  }

  return startYear || endYear || 'Periodo nao informado';
};

const toArray = (value: string[] | string | null | undefined) => {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const fetchJson = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Resume API request failed: ${url}`);
  }

  return response.json() as Promise<T>;
};

const getProfileBaseUrl = (profileUrl: string, profileId: string | number) => {
  return `${profileUrl.replace(/\/$/, '')}/${profileId}`;
};

const emptyResume = (summary: string): ResumeData => ({
  profile: {
    name: 'Sem perfil cadastrado',
    title: 'Sem titulo cadastrado',
    location: 'Sem localizacao cadastrada',
    email: 'Sem email cadastrado',
    linkedinUrl: '',
    summary,
  },
  skills: [],
  academic: [],
  professional: [],
  projects: [],
  certifications: [],
});

const mapVercelApiToResume = async (profileUrl: string, profiles: VercelProfile[]): Promise<ResumeData> => {
  const profile = profiles[0];
  if (!profile) {
    return emptyResume('A API da Vercel respondeu, mas nao retornou nenhum perfil.');
  }

  if (!profile.id) {
    return emptyResume('A API da Vercel retornou um perfil sem id.');
  }

  const profileBaseUrl = getProfileBaseUrl(profileUrl, profile.id);
  const [experience, education, skills, projects, certificates] = await Promise.all([
    fetchJson<VercelExperience[]>(`${profileBaseUrl}/experience`),
    fetchJson<VercelEducation[]>(`${profileBaseUrl}/education`),
    fetchJson<VercelSkill[]>(`${profileBaseUrl}/skills`),
    fetchJson<VercelProject[]>(`${profileBaseUrl}/projects`),
    fetchJson<VercelCertificate[]>(`${profileBaseUrl}/certificates`),
  ]);

  const skillGroups = skills.reduce<Record<string, string[]>>((groups, skill) => {
    const category = skill.category_name ?? 'Competencias';
    groups[category] ??= [];
    if (skill.name) {
      groups[category].push(skill.name);
    }
    return groups;
  }, {});

  return {
    profile: {
      name: profile.full_name ?? ERROR_MESSAGE,
      title: profile.title ?? ERROR_MESSAGE,
      location: profile.location ?? ERROR_MESSAGE,
      email: profile.email ?? ERROR_MESSAGE,
      linkedinUrl: profile.linkedin ?? profile.github ?? profile.website ?? '',
      summary: profile.bio ?? ERROR_MESSAGE,
    },
    skills: Object.entries(skillGroups).map(([title, items]) => ({
      id: title,
      title,
      items,
    })),
    academic: education.map((item) => ({
      id: String(item.id ?? `${item.institution}-${item.course}`),
      course: item.course ?? item.degree ?? ERROR_MESSAGE,
      institution: item.institution ?? item.school ?? ERROR_MESSAGE,
      period: getPeriod(item.start_date, item.end_date, item.is_current),
      status: item.status,
      details: item.description ? [item.description] : [],
    })),
    professional: experience.map((item) => ({
      id: String(item.id ?? `${item.company}-${item.role}`),
      role: item.role ?? ERROR_MESSAGE,
      company: item.company ?? ERROR_MESSAGE,
      period: getPeriod(item.start_date, item.end_date, item.is_current),
      location: item.location ?? ERROR_MESSAGE,
      highlights: item.description ? [item.description] : [],
    })),
    projects: projects.map((item) => ({
      id: String(item.id ?? item.name ?? item.title),
      title: item.title ?? item.name ?? ERROR_MESSAGE,
      context: 'Projeto',
      year: item.year ? String(item.year) : undefined,
      description: item.description ?? ERROR_MESSAGE,
      tech: toArray(item.tech_stack ?? item.technologies),
      links: [
        item.repository_url ?? item.github
          ? { label: 'GitHub', url: (item.repository_url ?? item.github) as string }
          : null,
        item.demo_url ?? item.url ? { label: 'Link', url: (item.demo_url ?? item.url) as string } : null,
      ].filter(Boolean) as { label: string; url: string }[],
    })),
    certifications: certificates.map((item) => ({
      id: String(item.id ?? item.name ?? item.title ?? item.course),
      course: item.course ?? item.name ?? item.title ?? ERROR_MESSAGE,
      institution: item.institution ?? item.issuer ?? ERROR_MESSAGE,
      period: getPeriod(item.issue_date, item.expiration_date),
      details: item.description ? [item.description] : [],
    })),
  };
};

export async function fetchResume(): Promise<{ data: ResumeData; source: 'backend' | 'error' }> {
  const apiUrl = process.env.EXPO_PUBLIC_RESUME_API_URL;

  if (!apiUrl) {
    return { data: errorResume, source: 'error' };
  }

  try {
    const json = await fetchJson<unknown>(apiUrl);
    const data = isResumeData(json)
      ? json
      : await mapVercelApiToResume(apiUrl, Array.isArray(json) ? json : []);

    return { data, source: 'backend' };
  } catch (error) {
    return { data: errorResume, source: 'error' };
  }
}
