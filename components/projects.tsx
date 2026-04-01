import { ProjectMetadata } from '@/lib/projects';
import { formatDate } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

export default function Projects({
  projects,
}: {
  projects: ProjectMetadata[];
}) {
  return (
    <ul className='grid grid-cols-1 gap-8 sm:grid-cols-2'>
      {projects.map(project => (
        <li
          key={project.slug}
          className='group border-border/50 bg-card hover:border-border relative flex flex-col overflow-hidden rounded-xl border transition-colors'
        >
          <Link href={`/projects/${project.slug}`}>
            {project.image && (
              <div className='relative aspect-video w-full overflow-hidden sm:h-60'>
                <Image
                  src={project.image}
                  fill
                  alt={project.title || ''}
                  className='bg-muted object-contain transition-transform duration-500 ease-out group-hover:scale-105'
                />
              </div>
            )}

            <div className='from-background/90 via-background/40 absolute inset-0 bg-linear-to-t to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100' />

            <div className='absolute inset-x-0 bottom-0 flex translate-y-4 transform flex-col p-6 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100'>
              <h2 className='font-heading text-foreground line-clamp-1 text-xl font-bold'>
                {project.title}
              </h2>
              <p className='text-muted-foreground mt-1 line-clamp-1 text-sm'>
                {project.summary}
              </p>
              <p className='text-muted-foreground mt-2 text-xs font-light'>
                {formatDate(project.publishedAt ?? '')}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
