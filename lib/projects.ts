import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';

const rootDirectory = path.join(process.cwd(), 'content', 'projects');

export type Project = {
  content: string;
  metadata: ProjectMetadata;
};

export type ProjectMetadata = {
  title?: string;
  image?: string;
  summary?: string;
  author?: string;
  publishedAt?: string;
  slug: string;
};

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const filePath = path.join(rootDirectory, `${slug}.mdx`);
    const fileContents = await fs.promises.readFile(filePath, {
      encoding: 'utf-8',
    });
    const { data, content } = matter(fileContents);
    return { metadata: { ...data, slug }, content };
  } catch {
    return null;
  }
}

export async function getProjects(limit?: number): Promise<ProjectMetadata[]> {
  const files = fs.readdirSync(rootDirectory);
  const projects = files
    .map(file => getProjectMetadata(file))
    .sort((a, b) =>
      new Date(a.publishedAt ?? '') < new Date(b.publishedAt ?? '') ? -1 : 1,
    );

  if (limit) {
    return projects.slice(0, limit);
  }

  return projects;
}

export function getProjectMetadata(filepath: string): ProjectMetadata {
  const slug = filepath.replace(/\.mdx$/, '');
  const filePath = path.join(rootDirectory, filepath);
  const fileContent = fs.readFileSync(filePath, { encoding: 'utf8' });
  const { data } = matter(fileContent);
  return { ...data, slug };
}
