import Link from 'next/link';

export default function EditMeetingNotFound() {
  return (
    <section className="max-w-lg mx-auto my-12 bg-white border border-slate-200 rounded-lg p-6 text-center shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Meeting not found
      </h1>
      <p className="text-sm text-slate-600 mb-6">
        The sacrament meeting you are trying to edit does not exist or may have
        been removed.
      </p>
      <Link
        href="/meetings"
        className="inline-block px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors"
      >
        Back to Meetings
      </Link>
    </section>
  );
}