import type { Metadata } from 'next';
import { LoginForm } from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to manage Oak Ridge Ward sacrament meeting agendas.',
};

interface LoginPageProps {
  searchParams?: Promise<{ callbackUrl?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolved = await searchParams;
  const callbackUrl = resolved?.callbackUrl || '/meetings';

  return (
    <main className="flex items-center justify-center py-10">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Bishopric Sign In
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Sign in to create, edit, or delete sacrament meeting programs.
          </p>
        </div>

        <LoginForm callbackUrl={callbackUrl} />

        <div className="rounded-md bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600">
          <p className="font-semibold text-slate-800 mb-1">
            Demo Credentials:
          </p>
          <p>Email: bishopric@oakridgeward.org</p>
          <p>Password: WardPlanner2026!</p>
        </div>
      </div>
    </main>
  );
}