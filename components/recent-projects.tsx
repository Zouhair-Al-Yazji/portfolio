import Link from 'next/link';
import { getProjects } from '@/lib/projects';
import Projects from './projects';

export default async function RecentProjects() {
  const projects = await getProjects(4);

  return (
    <section className='mb-24'>
      <h2 className='mb-6 text-3xl font-bold'>Recent projects</h2>

      <Projects projects={projects} />

      <Link
        href='/projects'
        className='text-muted-foreground hover:text-foreground mt-8 inline-flex underline transition-colors'
      >
        All projects
      </Link>
    </section>
  );
}
