'use client';

import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHomePage
          ? 'bg-transparent text-white'
          : 'bg-dark-gray/95 backdrop-blur-md text-white border-b border-white/10'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <Link href="/" className="flex items-center gap-4">
          <div className="w-10 h-10 bg-golden-yellow-500 rounded-full flex items-center justify-center">
            <span className="text-black font-bold">A</span>
          </div>
          <h1 className="text-xl font-bold uppercase">AYLF Community</h1>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/spaces"
            className={`transition-colors ${
              isHomePage
                ? 'hover:text-golden-yellow-400'
                : 'hover:text-golden-yellow-300'
            }`}
          >
            Spaces
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                href="/dashboard"
                className={`transition-colors ${
                  isHomePage
                    ? 'hover:text-golden-yellow-400'
                    : 'hover:text-golden-yellow-300'
                }`}
              >
                Dashboard
              </Link>
              <div className="flex items-center gap-4">
                <span className="text-sm">
                  {user?.firstName} {user?.lastName}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-golden-yellow-500 text-black px-4 py-2 rounded-lg uppercase font-semibold text-sm hover:bg-golden-yellow-600 transition-all transform hover:scale-105"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className={`transition-colors ${
                  isHomePage
                    ? 'hover:text-golden-yellow-400'
                    : 'hover:text-golden-yellow-300'
                }`}
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="bg-golden-yellow-500 text-black px-6 py-2 rounded-lg uppercase font-semibold text-sm hover:bg-golden-yellow-600 transition-all transform hover:scale-105 border border-transparent hover:border-golden-yellow-400"
              >
                Start free trial
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

