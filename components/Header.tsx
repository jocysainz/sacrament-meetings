import Link from 'next/link';
import { auth } from '@/auth';
import NavLinks from './NavLinks';
import { SignOutButton } from './SignOutButton';

export default async function Header() {
  const session = await auth();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="bg-blue-700 text-white shadow-md print:hidden">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Oak Ridge Ward</h1>
          <p className="text-xs text-blue-200">Today: {today}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <NavLinks />
          {session?.user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-blue-500">
              <span className="text-xs text-blue-100 hidden md:inline">
                {session.user.name}
              </span>
              <SignOutButton />
            </div>
          ) : (
            <Link
              href="/login"
              className="px-3 py-1.5 text-xs font-semibold text-blue-800 bg-white hover:bg-blue-50 rounded-md transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}