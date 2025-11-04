'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function BottomNav() {
  const pathname = usePathname();
  const isActive = (href: string) => (pathname === href ? 'active' : '');

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className={isActive('/')}>Home</Link>
        <Link href="/tasks" className={isActive('/tasks')}>Tasks</Link>
        <Link href="/settings" className={isActive('/settings')}>Settings</Link>
      </div>
    </nav>
  );
}
