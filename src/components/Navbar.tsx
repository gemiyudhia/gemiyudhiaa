'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navItems = [
  { href: '/about-me', label: 'About' },
  { href: '/work', label: 'Projects' },
  { href: '/til', label: 'TIL' },
  { href: '/contact-me', label: 'Contact' },
];

const Navbar = () => {
  const pathname = usePathname();
  const isLinkActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="w-full bg-paper border-b border-hairline">
      <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between font-mono">
        <Link href="/" className="text-sm text-ink">
          <span className="sm:hidden">Gemi</span>
          <span className="hidden sm:inline">Gemi Yudhia</span>
        </Link>
        <nav className="flex items-center gap-x-3 md:gap-x-8">
          {navItems.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-[12px] md:text-sm link-underline pb-0.5 ${
                  active
                    ? 'text-moss [background-size:100%_1px]'
                    : 'text-graphite hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
