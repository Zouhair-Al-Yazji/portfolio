import PostsWithSearch from '@/components/posts-with-search';
import { getPosts } from '@/lib/posts';

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <section className='mb-24'>
      <h1 className='title mb-12'>Posts</h1>

      <PostsWithSearch posts={posts} />
    </section>
  );
}
