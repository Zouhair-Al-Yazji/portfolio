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
          className='group relative flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card transition-colors hover:border-border'
        >
          <Link href={`/projects/${project.slug}`}>
            {project.image && (
              <div className='relative h-72 w-full overflow-hidden sm:h-60'>
                <Image
                  src={project.image}
                  fill
                  alt={project.title || ''}
                  className='object-cover transition-transform duration-500 ease-out group-hover:scale-105'
                />
              </div>
            )}

            <div className='absolute inset-0 bg-linear-to-t from-background/90 via-background/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100' />

            <div className='absolute inset-x-0 bottom-0 flex transform flex-col transition-all duration-300 ease-out translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 p-6'>
              <h2 className='font-heading text-xl font-bold text-foreground line-clamp-1'>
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
