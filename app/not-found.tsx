import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className='mb-24 pt-30'>
      <div className='mx-auto max-w-max'>
        <main className='gap-8 sm:flex'>
          <p className='text-4xl font-bold tracking-tight sm:text-5xl'>404</p>
          <div>
            <h1 className='text-4xl font-bold tracking-tight sm:text-5xl'>
              Page not found
            </h1>
            <p className='mt-1'>
              Please check the URL in the address bar and try again.
            </p>

            <div className='mt-10'>
              <Link href='/' className='flex items-center gap-4 font-medium'>
                <ArrowLeftIcon />
                <span>Go back home</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}
