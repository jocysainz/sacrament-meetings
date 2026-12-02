import { signOut } from '@/auth';

export function SignOutButton() {
  return (
    <form
      action={async () => {
        'use server';
        await signOut({ redirectTo: '/' });
      }}
    >
      <button
        type="submit"
        className="px-3 py-1.5 text-xs font-semibold text-blue-800 bg-white hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
      >
        Sign Out
      </button>
    </form>
  );
}