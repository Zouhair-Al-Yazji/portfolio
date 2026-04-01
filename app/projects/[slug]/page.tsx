import { formatDate } from '@/lib/utils';
import { ArrowLeftIcon, ClockIcon } from '@/components/icons';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MdxContent from '@/components/mdx-content';
import { getProjectBySlug, getProjects } from '@/lib/projects';

export async function generateStaticParams() {
  const projects = await getProjects();
  const slugs = projects.map(project => ({ slug: project.slug }));
  return slugs;
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return notFound();
  }

  const { content, metadata } = project;
  const { author, image, publishedAt, title } = metadata;

  return (
    <section>
      <header className='-mt-6 mb-12'>
        <Link
          href='/projects'
          className='text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2 text-sm font-light transition-colors'
        >
          <ArrowLeftIcon />
          <span>Back to projects</span>
        </Link>
        {image && (
          <div className='relative mb-6 h-96 w-full overflow-hidden rounded-lg shadow-lg'>
            <Image
              src={image}
              alt={title || ''}
              fill
              className='object-cover'
            />
          </div>
        )}

        <h1 className='mb-4 text-4xl leading-tight font-bold tracking-tighter md:leading-none lg:text-5xl'>
          {title}
        </h1>

        <div className='text-muted-foreground flex items-center gap-2 text-sm font-light'>
          <span>image</span>

          <div className='flex grow flex-col sm:flex-row sm:items-center sm:justify-between'>
            <div>
              <span>{author}</span>/<span>{formatDate(publishedAt ?? '')}</span>
            </div>

            <div className='flex items-center gap-1'>
              <ClockIcon className='size-5' />
              <span>7 min read</span>
            </div>
          </div>
        </div>
      </header>

      <main className='prose dark:prose-invert mt-16'>
        <MdxContent source={content} />
      </main>
    </section>
  );
}
