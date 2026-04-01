export default function Skills() {
  return (
    <section className='mb-24 bg-gray-50 py-20'>
      <h2 className='mb-8 text-center text-3xl font-semibold'>Tech Stack</h2>
      <div className='flex flex-wrap justify-center gap-4'>
        {[
          'React',
          'Next.js',
          'TypeScript',
          'Tailwind CSS',
          'JavaScript',
          'Git',
        ].map(skill => (
          <span
            key={skill}
            className='rounded-full border bg-white px-4 py-2 text-sm shadow-sm'
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
