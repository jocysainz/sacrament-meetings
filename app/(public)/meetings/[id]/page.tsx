import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMeetingById } from '@/lib/meetings-db';
import MeetingDetail from '@/components/MeetingDetail';
import PrintButton from '@/components/PrintButton';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const numId = parseInt(id, 10);

  if (isNaN(numId)) {
    return {
      title: 'Meeting Not Found',
      description: 'The requested sacrament meeting program could not be found.',
    };
  }

  const meeting = await getMeetingById(numId);

  if (!meeting) {
    return {
      title: 'Meeting Not Found',
      description: 'The requested sacrament meeting program could not be found.',
    };
  }

  const title = `${meeting.date} Sacrament Meeting`;
  const description = `Oak Ridge Ward ${meeting.meetingType} meeting program for ${meeting.date}, presided by ${meeting.presiding} and conducted by ${meeting.conducting}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  };
}

export default async function MeetingDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const numId = parseInt(resolvedParams.id, 10);

  if (isNaN(numId)) {
    notFound();
  }

  const meeting = await getMeetingById(numId);
  if (!meeting) {
    notFound();
  }

  return (
    <div>
      <div className="flex justify-end mb-4 print:hidden">
        <PrintButton />
      </div>
      <MeetingDetail meeting={meeting} />
    </div>
  );
}