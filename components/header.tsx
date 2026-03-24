import Link from 'next/link';
import ThemeToggle from './theme-toggle';

export default function Header() {
  return (
    <header className='bg-background/75 fixed inset-x-0 top-0 z-50 mb-16 py-6 backdrop-blur-sm'>
      <nav className='container mx-auto flex max-w-3xl items-center justify-between px-6'>
        <div>
          <Link href='/' className='font-heading text-2xl font-bold'>
            ZE
          </Link>
        </div>

        <ul className='text-muted-foreground flex items-center gap-4 text-sm font-light'>
          <li className='hover:text-foreground transition-colors'>
            <Link href='/posts'>Posts</Link>
          </li>
          <li className='hover:text-foreground transition-colors'>
            <Link href='/projects'>Projects</Link>
          </li>
          <li className='hover:text-foreground transition-colors'>
            <Link href='/contact'>Contact</Link>
          </li>
        </ul>

        <div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
