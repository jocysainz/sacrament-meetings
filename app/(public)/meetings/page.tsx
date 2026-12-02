import type { Metadata } from 'next';
import Link from 'next/link';
import { auth } from '@/auth';
import MeetingCard from '@/components/MeetingCard';
import { MeetingSearch } from '@/components/MeetingSearch';
import { Pagination } from '@/components/Pagination';
import { getMeetings, getMeetingsTotalPages } from '@/lib/meetings-db';

export const metadata: Metadata = {
  title: 'Scheduled Meetings',
  description:
    'Browse, search, and manage scheduled Oak Ridge Ward sacrament meeting agendas.',
};

export default async function MeetingsPage(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const [session, meetings, totalPages] = await Promise.all([
    auth(),
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
  ]);

  const isSignedIn = Boolean(session?.user);

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="text-xl font-bold text-slate-800">Scheduled Meetings</h3>
        {isSignedIn ? (
          <Link
            href="/meetings/new"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors"
          >
            + New Meeting
          </Link>
        ) : (
          <Link
            href="/login?callbackUrl=/meetings/new"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
          >
            Sign in to manage meetings
          </Link>
        )}
      </div>
      <MeetingSearch />
      {meetings.length === 0 ? (
        <p className="text-slate-600 py-8">
          No meetings found matching your search.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {meetings.map((meeting) => (
            <MeetingCard
              key={meeting.id}
              meeting={meeting}
              canManage={isSignedIn}
            />
          ))}
        </div>
      )}
      <Pagination totalPages={totalPages} />
    </section>
  );
}