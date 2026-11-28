import MeetingForm from '@/components/MeetingForm';
import { createMeeting } from '@/lib/actions';

export default function NewMeetingPage() {
  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Create Sacrament Meeting
      </h1>
      <p className="text-sm text-slate-600 mb-6">
        Fill out the agenda details below to schedule a new ward sacrament
        meeting.
      </p>
      <MeetingForm action={createMeeting} submitLabel="Create Meeting" />
    </div>
  );
}