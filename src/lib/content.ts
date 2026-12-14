import matter from 'gray-matter';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { marked } from 'marked';

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  shortDescription: string;
  order: number;
  tags: string[];
  demo?: string;
  repo?: string;
  image: string;
  gallery?: string[];
  isCurrentPortfolio?: boolean;
}

export interface Project {
  slug: string;
  data: ProjectFrontmatter;
  content: string;
  htmlContent: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  shortBio: string;
  email: string;
  heroImage?: string;
  social: {
    github?: string;
    linkedin?: string;
  };
  site: {
    title: string;
    description: string;
  };
  visibility: {
    showHeader: boolean;
    showHero: boolean;
    showAbout: boolean;
    showProjects: boolean;
    showContact: boolean;
    showFooter: boolean;
  };
  aboutContent: string;
}

export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const configPath = join(process.cwd(), 'src', 'content', 'config.md');
    const file = readFileSync(configPath, 'utf8');
    const { data, content } = matter(file);
    const htmlContent = await marked(content.trim());

    return {
      name: data.name || 'Mi Nombre',
      role: data.role || 'Developer',
      shortBio: data.shortBio || '',
      email: data.email || '',
      heroImage: data.heroImage,
      social: data.social || {},
      site: data.site || { title: 'Mi Portafolio', description: '' },
      visibility: data.visibility || {
        showHeader: true,
        showHero: true,
        showAbout: true,
        showProjects: true,
        showContact: true,
        showFooter: true,
      },
      aboutContent: htmlContent,
    };
  } catch (error) {
    console.warn('No se pudo cargar config.md, usando valores por defecto');
    return {
      name: 'Mi Nombre',
      role: 'Developer',
      shortBio: 'Desarrollador',
      email: '',
      heroImage: undefined,
      social: {},
      site: { title: 'Mi Portafolio', description: '' },
      visibility: {
        showHeader: true,
        showHero: true,
        showAbout: true,
        showProjects: true,
        showContact: true,
        showFooter: true,
      },
      aboutContent: '',
    };
  }
}

export function getProjects(): Project[] {
  try {
    const projectsDir = join(process.cwd(), 'src', 'content', 'projects');
    const files = readdirSync(projectsDir).filter((file) => file.endsWith('.md'));

    const projects = files.map((file) => {
      const filePath = join(projectsDir, file);
      const fileContent = readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContent);
      const htmlContent = marked.parse(content.trim()) as string;

      return {
        slug: data.slug,
        data: {
          title: data.title,
          slug: data.slug,
          shortDescription: data.shortDescription,
          order: data.order || 0,
          tags: data.tags || [],
          demo: data.demo,
          repo: data.repo,
          image: data.image,
          gallery: data.gallery || [],
          isCurrentPortfolio: data.isCurrentPortfolio || false,
        },
        content: content.trim(),
        htmlContent,
      };
    });

    return projects.sort((a, b) => a.data.order - b.data.order);
  } catch (error) {
    console.warn('No se pudo cargar proyectos, retornando array vacío');
    return [];
  }
}
