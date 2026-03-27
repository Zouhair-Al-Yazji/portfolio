import Projects from '@/components/projects';
import { getProjects } from '@/lib/projects';

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className='mb-24'>
      <h1 className='title mb-12'>Projects</h1>

      <Projects projects={projects} />
    </section>
  );
}
