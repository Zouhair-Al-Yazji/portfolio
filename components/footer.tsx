'use client';

import { GithubLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react';
import Link from 'next/link';

const navigation = [
  { name: 'Linked in', href: '#', icon: LinkedinLogoIcon },
  { name: 'Github', href: '#', icon: GithubLogoIcon },
];

export default function Footer() {
  return (
    <footer className='py-8'>
      <div className='container mx-auto max-w-3xl px-4'>
        <div className='md:flex md:items-center md:justify-between'>
          <div className='flex justify-center space-x-6 md:order-2'>
            {navigation.map(item => (
              <Link
                href={item.href}
                key={item.name}
                target='_blank'
                rel='noreferrer noopener'
                className='text-muted-foreground hover:text-foreground transition-colors'
              >
                <span className='sr-only'>{item.name}</span>
                <item.icon aria-hidden='true' className='size-5' />
              </Link>
            ))}
          </div>

          <div className='mt-8 md:order-1 md:mt-0'>
            <p className='text-muted-foreground text-center text-xs leading-5'>
              &copy; {new Date().getFullYear()} Zouhair Elyazji. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
