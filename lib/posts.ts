import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';

const rootDirectory = path.join(process.cwd(), 'content', 'posts');

export type Post = {
  metadata: PostMetadata;
  content: string;
};

export type PostMetadata = {
  title?: string;
  image?: string;
  summary?: string;
  author?: string;
  publishedAt?: string;
  slug: string;
};

export async function getPostBySlug(slug: string): Promise<Post | null> {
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

export async function getPosts(limit?: number): Promise<PostMetadata[]> {
  const files = fs.readdirSync(rootDirectory);

  const posts = files
    .map(file => getPostMetadata(file))
    .sort((a, b) =>
      new Date(a.publishedAt ?? '') < new Date(b.publishedAt ?? '') ? -1 : 1,
    );

  if (limit) {
    return posts.slice(0, limit);
  }

  return posts;
}

export function getPostMetadata(filepath: string): PostMetadata {
  const slug = filepath.replace(/\.mdx$/, '');
  const filePath = path.join(rootDirectory, filepath);
  const fileContent = fs.readFileSync(filePath, { encoding: 'utf8' });
  const { data } = matter(fileContent);
  return { ...data, slug };
}
