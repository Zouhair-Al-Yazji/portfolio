import Intro from '@/components/intro';
import RecentPosts from '@/components/recent-posts';
import RecentProjects from '@/components/recent-projects';
import Skills from '@/components/skills';

export default function Home() {
  return (
    <section>
      <Intro />
      <RecentProjects />
      <Skills />
      <RecentPosts />
    </section>
  );
}
