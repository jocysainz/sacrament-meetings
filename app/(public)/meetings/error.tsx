'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface MeetingsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function MeetingsError({ error, reset }: MeetingsErrorProps) {
  useEffect(() => {
    console.error('Meetings route error:', error);
  }, [error]);

  return (
    <section
      role="alert"
      className="max-w-lg mx-auto my-12 bg-white border border-red-200 rounded-lg p-6 text-center shadow-sm"
    >
      <h2 className="text-xl font-bold text-slate-900 mb-2">
        Something went wrong
      </h2>
      <p className="text-sm text-slate-600 mb-6">
        {error.message ||
          'An unexpected error occurred while loading or saving sacrament meeting data.'}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/meetings"
          className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
        >
          Back to Meetings
        </Link>
      </div>
    </section>
  );
}