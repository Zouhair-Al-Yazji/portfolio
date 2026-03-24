'use client';

import { useTheme } from 'next-themes';
import { Button } from './ui/button';
import { SunIcon, MoonIcon } from '@phosphor-icons/react';

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <Button
      size='sm'
      variant='ghost'
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      aria-label='Toggle theme'
    >
      <SunIcon className='hidden size-4 text-orange-300 dark:block' />
      <MoonIcon className='block size-4 text-sky-950 dark:hidden' />
    </Button>
  );
}
