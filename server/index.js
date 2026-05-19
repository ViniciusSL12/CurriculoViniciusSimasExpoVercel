const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { Pool } = require('pg');

const loadEnv = () => {
  const envPath = path.join(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) {
    return;
  }

  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim().replace(/^["']|["']$/g, '');
    process.env[key] ??= value;
  }
};

loadEnv();

const HOST = process.env.HOST ?? '0.0.0.0';
const PORT = Number(process.env.PORT ?? 3001);
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL nao foi configurada.');
  process.exit(1);
}

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

const sendJson = (response, statusCode, payload) => {
  response.writeHead(statusCode, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8',
  });
  response.end(JSON.stringify(payload));
};

const rows = async (client, query) => {
  const result = await client.query(query);
  return result.rows;
};

const emptyResume = {
  profile: {
    name: 'Cadastre seu nome no Neon',
    title: 'Cadastre seu titulo profissional',
    location: 'Cadastre sua localizacao',
    email: 'Cadastre seu email',
    linkedinUrl: '',
    summary: 'As tabelas ja estao prontas. Insira seus dados no Neon para preencher o curriculo.',
  },
  skills: [],
  academic: [],
  professional: [],
  projects: [],
  certifications: [],
};

const fetchResume = async () => {
  const client = await pool.connect();

  try {
    const [profile] = await rows(
      client,
      `
        select
          name,
          title,
          location,
          email,
          linkedin_url as "linkedinUrl",
          summary
        from resume_profile
        order by updated_at desc
        limit 1
      `,
    );

    if (!profile) {
      return emptyResume;
    }

    const [skills, academic, professional, projects, certifications] = await Promise.all([
      rows(
        client,
        `
          select id::text, title, items
          from resume_skill_group
          order by display_order, title
        `,
      ),
      rows(
        client,
        `
          select id::text, course, institution, period, status, details
          from resume_academic_experience
          order by display_order, period desc
        `,
      ),
      rows(
        client,
        `
          select id::text, role, company, period, location, highlights
          from resume_professional_experience
          order by display_order, period desc
        `,
      ),
      rows(
        client,
        `
          select id::text, title, context, year, description, tech, links
          from resume_project
          order by display_order, year desc
        `,
      ),
      rows(
        client,
        `
          select id::text, course, institution, period, details
          from resume_certification
          order by display_order, period desc
        `,
      ),
    ]);

    return {
      profile,
      skills,
      academic,
      professional,
      projects,
      certifications,
    };
  } finally {
    client.release();
  }
};

const server = http.createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    sendJson(response, 204, {});
    return;
  }

  const requestUrl = new URL(request.url ?? '/', `http://${request.headers.host}`);

  if (request.method !== 'GET' || requestUrl.pathname !== '/resume') {
    sendJson(response, 404, { error: 'Rota nao encontrada.' });
    return;
  }

  try {
    const resume = await fetchResume();
    sendJson(response, 200, resume);
  } catch (error) {
    console.error(error);
    sendJson(response, 500, { error: 'Erro ao carregar dados do curriculo.' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Resume API rodando em http://${HOST}:${PORT}/resume`);
});
