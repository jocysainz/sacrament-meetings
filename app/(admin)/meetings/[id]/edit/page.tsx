import { notFound } from 'next/navigation';
import MeetingForm from '@/components/MeetingForm';
import { updateMeeting } from '@/lib/actions';
import { getMeetingById } from '@/lib/meetings-db';

interface EditMeetingPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditMeetingPage({
  params,
}: EditMeetingPageProps) {
  const { id } = await params;
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const meeting = await getMeetingById(numericId);

  if (!meeting) {
    notFound();
  }

  const updateMeetingWithId = updateMeeting.bind(null, meeting.id);

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Edit Sacrament Meeting
      </h1>
      <p className="text-sm text-slate-600 mb-6">
        Update the program details for the {meeting.date} meeting.
      </p>
      <MeetingForm
        action={updateMeetingWithId}
        initialData={meeting}
        submitLabel="Save Changes"
      />
    </div>
  );
}