'use server';

import { AuthError } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { auth, signIn } from '@/auth';
import {
  addMeeting,
  deleteMeeting as deleteMeetingFromDb,
  updateMeeting as updateMeetingInDb,
} from './meetings-db';
import type { SacramentMeeting, SpeakerItem, WardBusinessItem } from './types';

async function requireAuthenticatedSession() {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Unauthorized: You must be signed in to manage meetings.');
  }
  return session;
}

export async function authenticate(
  _prevState: string | undefined,
  formData: FormData
): Promise<string | undefined> {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: String(formData.get('redirectTo') || '/meetings'),
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.';
        default:
          return 'Something went wrong while signing in.';
      }
    }
    throw error; // Re-throw Next.js redirect errors
  }
}

const MeetingFormSchema = z.object({
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please select a valid meeting date.'),
  meetingType: z.enum(['regular', 'testimony', 'stake', 'general'], {
    message: 'Please select a valid meeting type.',
  }),
  presiding: z
    .string()
    .trim()
    .min(2, 'Presiding leader name must be at least 2 characters.'),
  conducting: z
    .string()
    .trim()
    .min(2, 'Conducting leader name must be at least 2 characters.'),
  openingHymnNumber: z.coerce
    .number({ message: 'Enter a valid opening hymn number.' })
    .int('Hymn number must be a whole number.')
    .min(1, 'Opening hymn number must be at least 1.')
    .max(999, 'Opening hymn number must be 999 or less.'),
  openingHymnTitle: z
    .string()
    .trim()
    .min(2, 'Opening hymn title is required.'),
  openingPrayer: z
    .string()
    .trim()
    .min(2, 'Invocation (opening prayer) name is required.'),
  sacramentHymnNumber: z.coerce
    .number({ message: 'Enter a valid sacrament hymn number (0 if none).' })
    .int('Hymn number must be a whole number.')
    .min(0, 'Sacrament hymn number cannot be negative.')
    .max(999, 'Sacrament hymn number must be 999 or less.'),
  sacramentHymnTitle: z.string().trim().default(''),
  closingHymnNumber: z.coerce
    .number({ message: 'Enter a valid closing hymn number.' })
    .int('Hymn number must be a whole number.')
    .min(1, 'Closing hymn number must be at least 1.')
    .max(999, 'Closing hymn number must be 999 or less.'),
  closingHymnTitle: z
    .string()
    .trim()
    .min(2, 'Closing hymn title is required.'),
  closingPrayer: z
    .string()
    .trim()
    .min(2, 'Benediction (closing prayer) name is required.'),
  announcementsText: z.string().optional().default(''),
  wardBusinessText: z.string().optional().default(''),
  stakeBusiness: z.boolean().default(false),
  speakersText: z.string().optional().default(''),
});

export type MeetingFieldErrors = Partial<
  Record<keyof z.infer<typeof MeetingFormSchema>, string[]>
>;

export interface MeetingActionState {
  message?: string | null;
  errors?: MeetingFieldErrors;
}

function parseLines(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseSpeakers(raw: string): SpeakerItem[] {
  return parseLines(raw).map((line) => {
    const parts = line.split('|').map((part) => part.trim());
    const name = parts[0] ?? '';
    const topic = parts[1] ?? '';
    const rawType = (parts[2] ?? 'speaker').toLowerCase();
    const type: SpeakerItem['type'] =
      rawType === 'musical-number' || rawType === 'music'
        ? 'musical-number'
        : 'speaker';

    return { name, topic, type };
  });
}

function parseWardBusiness(raw: string): WardBusinessItem[] {
  return parseLines(raw).map((description) => ({ description }));
}

function extractMeetingPayload(formData: FormData) {
  return {
    date: String(formData.get('date') ?? ''),
    meetingType: String(formData.get('meetingType') ?? ''),
    presiding: String(formData.get('presiding') ?? ''),
    conducting: String(formData.get('conducting') ?? ''),
    openingHymnNumber:
      formData.get('openingHymnNumber') === ''
        ? undefined
        : formData.get('openingHymnNumber'),
    openingHymnTitle: String(formData.get('openingHymnTitle') ?? ''),
    openingPrayer: String(formData.get('openingPrayer') ?? ''),
    sacramentHymnNumber: formData.get('sacramentHymnNumber') || 0,
    sacramentHymnTitle: String(formData.get('sacramentHymnTitle') ?? ''),
    closingHymnNumber:
      formData.get('closingHymnNumber') === ''
        ? undefined
        : formData.get('closingHymnNumber'),
    closingHymnTitle: String(formData.get('closingHymnTitle') ?? ''),
    closingPrayer: String(formData.get('closingPrayer') ?? ''),
    announcementsText: String(formData.get('announcementsText') ?? ''),
    wardBusinessText: String(formData.get('wardBusinessText') ?? ''),
    stakeBusiness: formData.get('stakeBusiness') === 'on',
    speakersText: String(formData.get('speakersText') ?? ''),
  };
}

function toMeetingRecord(
  data: z.infer<typeof MeetingFormSchema>
): Omit<SacramentMeeting, 'id'> {
  return {
    date: data.date,
    meetingType: data.meetingType,
    presiding: data.presiding,
    conducting: data.conducting,
    announcements: parseLines(data.announcementsText),
    openingHymn: {
      number: data.openingHymnNumber,
      title: data.openingHymnTitle,
    },
    openingPrayer: data.openingPrayer,
    wardBusiness: parseWardBusiness(data.wardBusinessText),
    stakeBusiness: data.stakeBusiness,
    sacramentHymn: {
      number: data.sacramentHymnNumber,
      title: data.sacramentHymnTitle,
    },
    speakers: parseSpeakers(data.speakersText),
    closingHymn: {
      number: data.closingHymnNumber,
      title: data.closingHymnTitle,
    },
    closingPrayer: data.closingPrayer,
  };
}

export async function createMeeting(
  _prevState: MeetingActionState,
  formData: FormData
): Promise<MeetingActionState> {
  await requireAuthenticatedSession();

  const validated = MeetingFormSchema.safeParse(extractMeetingPayload(formData));

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Please fix the highlighted fields before creating the meeting.',
    };
  }

  try {
    await addMeeting(toMeetingRecord(validated.data));
  } catch (error) {
    console.error('Database Error: Failed to create sacrament meeting.', error);
    throw new Error('Unable to create the sacrament meeting. Please try again.');
  }

  revalidatePath('/meetings');
  revalidatePath('/meetings/current');
  redirect('/meetings');
}

export async function updateMeeting(
  id: number,
  _prevState: MeetingActionState,
  formData: FormData
): Promise<MeetingActionState> {
  await requireAuthenticatedSession();

  const validated = MeetingFormSchema.safeParse(extractMeetingPayload(formData));

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Please fix the highlighted fields before saving changes.',
    };
  }

  try {
    const updated = await updateMeetingInDb(id, toMeetingRecord(validated.data));
    if (!updated) {
      return {
        message: 'That sacrament meeting could not be found.',
      };
    }
  } catch (error) {
    console.error(`Database Error: Failed to update meeting ${id}.`, error);
    throw new Error('Unable to update the sacrament meeting. Please try again.');
  }

  revalidatePath('/meetings');
  revalidatePath(`/meetings/${id}`);
  revalidatePath('/meetings/current');
  redirect('/meetings');
}

export async function deleteMeeting(id: number): Promise<void> {
  await requireAuthenticatedSession();

  try {
    await deleteMeetingFromDb(id);
  } catch (error) {
    console.error(`Database Error: Failed to delete meeting ${id}.`, error);
    throw new Error('Unable to delete the sacrament meeting. Please try again.');
  }

  revalidatePath('/meetings');
  revalidatePath('/meetings/current');
}