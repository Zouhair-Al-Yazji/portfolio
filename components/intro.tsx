import Image from 'next/image';
import authorImage from '@/public/images/authors/Zouhair Elyazji.jpg';

export default function Intro() {
  return (
    <section className='mb-24 flex flex-col-reverse items-start gap-x-10 gap-y-4 md:flex-row md:items-center'>
      <div className='mt-2 flex-1 md:mt-0'>
        <h1 className='title no-underline'>Hey, I&#39;m Zouhair.</h1>
        <p className='text-muted-foreground mt-3 font-light'>
          I&#39;am a software engineer based in Gaza, Palestine. I&#39;am
          passionate about learning new technologies and sharing knowledge with
          others.
        </p>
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
