import Image from 'next/image';
import authorImage from '@/public/images/authors/Zouhair Elyazji.jpg';
import { Button } from './ui/button';
import Link from 'next/link';

export default function Intro() {
  return (
    <section className='mb-24 flex flex-col-reverse items-start gap-x-10 gap-y-4 md:flex-row md:items-center'>
      <div className='mt-2 flex-1 md:mt-0'>
        <h1 className='title no-underline'>Hey, I&#39;m Zouhair.</h1>
        <p className='text-muted-foreground mt-3 font-light'>
          I&#39;m a Frontend Developer crafting fast, modern, and user-focused
          web applications I build scalable interfaces using React, Next.js, and
          TypeScript — with a focus on performance and clean architecture.
        </p>

        <div className='mt-4'>
          <Link href='/projects'>
            <Button>View projects</Button>
          </Link>
        </div>
      </div>

      <div className='relative'>
        <Image
          src={authorImage}
          width={175}
          height={175}
          priority
          alt='Zouhair Elyazji'
          className='flex-1 rounded-lg'
        />
      </div>
    </section>
  );
}
