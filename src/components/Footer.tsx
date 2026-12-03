import Link from 'next/link';
import { DOWNLOAD_URL, FACEBOOK_URL } from '@/content/home';

const footerLinkClass =
  'inline-flex min-h-12 items-center py-2 text-gray-300 hover:text-accent transition-colors';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-8 pb-2 px-4 md:px-8 border-t border-gray-800 relative z-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-xl font-bold text-accent mb-4">W88 Game</h2>
            <p className="text-sm text-gray-300 mb-4">
              W88 Game is Pakistan&apos;s go-to APK guide for slots, live casino, sports and fishing. Earn and withdraw with JazzCash &amp; EasyPaisa payments.
            </p>
            <div className="flex space-x-4">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="W88 Game on Facebook"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full text-gray-400 hover:text-accent transition-colors"
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.77,7.46H14.5v-1.9c0-0.9,0.6-1.1,1-1.1h3V0.13H14.5c-4.1,0-5,2.9-5,4.8v2.5H6v4.5h3.5V22h5V11.96h3.35L18.77,7.46z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Quick Links</h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/" className={footerLinkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/download-w88-game" className={footerLinkClass}>
                  Download
                </Link>
              </li>
              <li>
                <Link href="/w88-game-for-pc" className={footerLinkClass}>
                  PC Version
                </Link>
              </li>
              <li>
                <Link href="/blog" className={footerLinkClass}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about-us" className={footerLinkClass}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className={footerLinkClass}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Resources</h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/deposit-money-in-w88-game" className={footerLinkClass}>
                  Deposit Guide
                </Link>
              </li>
              <li>
                <Link href="/withdraw-money-from-w88-game" className={footerLinkClass}>
                  Withdraw Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/w88-game-registration-login-guide" className={footerLinkClass}>
                  Account &amp; Login
                </Link>
              </li>
              <li>
                <Link href="/blog/is-w88-game-safe-pakistan" className={footerLinkClass}>
                  Safety Guide
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={footerLinkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className={footerLinkClass}>
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Download App</h2>
            <p className="text-sm text-gray-300 mb-4">
              Download W88 Game to enjoy slots, live casino and sports action with real wallet play on your Android device.
            </p>
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn group relative inline-flex min-h-12 w-full max-w-xs items-center justify-between gap-3 overflow-hidden rounded-xl border border-[#FFC933]/55 bg-[#17140F]/95 px-3 py-2.5 text-white"
            >
              <span className="relative z-10 text-left leading-tight">
                <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#FFC933]">
                  Official APK
                </span>
                <span className="block text-sm font-bold tracking-wide">DOWNLOAD NOW</span>
              </span>
              <span className="download-icon relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFC933] text-[#100E0C]" aria-hidden="true">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                </svg>
              </span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-4 pb-3 text-center text-sm text-gray-400">
          <p className="mb-0">
            © 2026 W88 Game. All rights reserved. |{' '}
            <Link href="/" className="inline-flex min-h-12 items-center underline-offset-2 hover:text-accent hover:underline">
              w88game.com.pk
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
