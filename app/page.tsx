import Intro from '@/components/intro';
import RecentPosts from '@/components/recent-posts';
import RecentProjects from '@/components/recent-projects';

export default function Home() {
  return (
    <section>
      <Intro />
      <RecentPosts />
      <RecentProjects />
    </section>
  );
}
