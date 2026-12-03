'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import MobileNavigation from './MobileNavigation';
import { DOWNLOAD_URL } from '@/content/home';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/download-w88-game', label: 'Download' },
  { href: '/deposit-money-in-w88-game', label: 'Deposit' },
  { href: '/withdraw-money-from-w88-game', label: 'Withdraw' },
  { href: '/w88-game-for-pc', label: 'PC Version' },
  { href: '/about-us', label: 'About Us' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact-us', label: 'Contact Us' },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="bg-primary py-3 px-4 md:px-8 sticky top-0 z-30 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center gap-4">
        <Link href="/" className="flex items-center shrink-0" aria-label="W88 Game home">
          <div className="relative h-11 w-11 overflow-hidden rounded-lg bg-black">
            <Image
              src="/w88game-header-logo.webp"
              alt="W88 Game Logo"
              width={447}
              height={447}
              className="object-contain h-11 w-11"
              priority={true}
              fetchPriority="high"
            />
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center rounded-lg border border-[#FFC933]/70 bg-[#FFC933] px-4 py-2 text-sm font-bold text-[#100E0C] transition hover:bg-[#FFE28A] hover:border-[#FFE28A]"
          >
            Download APK
          </a>

          <div className="relative hidden md:block" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-700 bg-[#1C1814] px-4 py-2 text-sm font-semibold text-white transition hover:border-[#FFC933]/60 hover:text-[#FFC933]"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
            >
              Menu
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className={`h-4 w-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {menuOpen && (
              <nav
                aria-label="Site pages"
                className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-gray-700 bg-[#14110E] shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                <ul className="py-2">
                  {navLinks.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive(href)
                            ? 'bg-[#FFC933]/12 text-[#FFC933]'
                            : 'text-gray-200 hover:bg-white/5 hover:text-[#FFC933]'
                        }`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
