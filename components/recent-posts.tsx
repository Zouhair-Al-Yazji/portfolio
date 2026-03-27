import { getPosts } from '@/lib/posts';
import Posts from './posts';
import Link from 'next/link';

export default async function RecentPosts() {
  const posts = await getPosts(4);

  return (
    <section className='mb-24'>
      <h2 className='mb-6 text-3xl font-bold'>Recent posts</h2>
      <Posts posts={posts} />

      <Link
        href='/posts'
        className='text-muted-foreground hover:text-foreground mt-8 inline-flex underline transition-colors'
      >
        All posts
      </Link>
    </section>
  );
}
