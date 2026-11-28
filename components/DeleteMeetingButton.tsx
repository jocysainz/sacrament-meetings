import { deleteMeeting } from '@/lib/actions';

interface DeleteMeetingButtonProps {
  id: number;
  date: string;
}

export default function DeleteMeetingButton({
  id,
  date,
}: DeleteMeetingButtonProps) {
  const deleteMeetingWithId = deleteMeeting.bind(null, id);

  return (
    <form action={deleteMeetingWithId}>
      <button
        type="submit"
        aria-label={`Delete meeting on ${date}`}
        className="w-full text-center text-sm font-semibold bg-red-50 text-red-700 hover:bg-red-100 py-2 px-3 rounded-md transition-colors cursor-pointer"
      >
        Delete
      </button>
    </form>
  );
}