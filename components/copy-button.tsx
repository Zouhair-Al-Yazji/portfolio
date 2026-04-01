'use client';

import { useState } from 'react';
import { CheckIcon, ClipboardIcon } from '@/components/icons';
import { cn } from '@/lib/utils';

export default function CopyButton({ content }: { content: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className={cn(
        'border-border absolute top-3 right-3 z-10 rounded-md border p-1.5 transition-all duration-200',
        'bg-background/80 backdrop-blur-sm',
        'opacity-0 group-hover:opacity-100',
        'hover:bg-accent hover:border-accent-foreground/20',
        copied ? 'text-primary' : 'text-muted-foreground',
      )}
      aria-label='Copy code'
    >
      {copied ? (
        <CheckIcon weight='bold' className='size-3.5' />
      ) : (
        <ClipboardIcon weight='bold' className='size-3.5' />
      )}
    </button>
  );
}
