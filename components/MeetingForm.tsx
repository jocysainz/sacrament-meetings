'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import type { MeetingActionState } from '@/lib/actions';
import type { SacramentMeeting } from '@/lib/types';

interface MeetingFormProps {
  action: (
    prevState: MeetingActionState,
    formData: FormData
  ) => Promise<MeetingActionState>;
  initialData?: SacramentMeeting;
  submitLabel?: string;
}

const initialState: MeetingActionState = {
  message: null,
  errors: {},
};

function FieldError({
  id,
  messages,
}: {
  id: string;
  messages?: string[];
}) {
  return (
    <div id={id} aria-live="polite" aria-atomic="true" className="min-h-5 mt-1">
      {messages &&
        messages.map((msg) => (
          <p key={msg} className="text-xs font-medium text-red-700">
            {msg}
          </p>
        ))}
    </div>
  );
}

export default function MeetingForm({
  action,
  initialData,
  submitLabel = 'Create Meeting',
}: MeetingFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  const defaultAnnouncements = (initialData?.announcements ?? []).join('\n');
  const defaultWardBusiness = (initialData?.wardBusiness ?? [])
    .map((item) => item.description)
    .join('\n');
  const defaultSpeakers = (initialData?.speakers ?? [])
    .map((item) => `${item.name} | ${item.topic} | ${item.type}`)
    .join('\n');

  return (
    <form
      action={formAction}
      noValidate
      className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-6"
    >
      {state.message && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800"
        >
          {state.message}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="date"
            className="block text-sm font-semibold text-slate-800 mb-1"
          >
            Meeting Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            defaultValue={initialData?.date ?? ''}
            aria-describedby="date-error"
            aria-invalid={Boolean(state.errors?.date)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <FieldError id="date-error" messages={state.errors?.date} />
        </div>

        <div>
          <label
            htmlFor="meetingType"
            className="block text-sm font-semibold text-slate-800 mb-1"
          >
            Meeting Type
          </label>
          <select
            id="meetingType"
            name="meetingType"
            defaultValue={initialData?.meetingType ?? 'regular'}
            aria-describedby="meetingType-error"
            aria-invalid={Boolean(state.errors?.meetingType)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            <option value="regular">Regular</option>
            <option value="testimony">Fast &amp; Testimony</option>
            <option value="stake">Stake Conference</option>
            <option value="general">General Conference</option>
          </select>
          <FieldError
            id="meetingType-error"
            messages={state.errors?.meetingType}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="presiding"
            className="block text-sm font-semibold text-slate-800 mb-1"
          >
            Presiding
          </label>
          <input
            id="presiding"
            name="presiding"
            type="text"
            required
            placeholder="e.g., Bishop David Miller"
            defaultValue={initialData?.presiding ?? ''}
            aria-describedby="presiding-error"
            aria-invalid={Boolean(state.errors?.presiding)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <FieldError id="presiding-error" messages={state.errors?.presiding} />
        </div>

        <div>
          <label
            htmlFor="conducting"
            className="block text-sm font-semibold text-slate-800 mb-1"
          >
            Conducting
          </label>
          <input
            id="conducting"
            name="conducting"
            type="text"
            required
            placeholder="e.g., Brother Carlos Rivera"
            defaultValue={initialData?.conducting ?? ''}
            aria-describedby="conducting-error"
            aria-invalid={Boolean(state.errors?.conducting)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <FieldError
            id="conducting-error"
            messages={state.errors?.conducting}
          />
        </div>
      </div>

      <fieldset className="border-t border-slate-200 pt-4 space-y-4">
        <legend className="text-sm font-bold text-slate-900 px-1">
          Opening &amp; Sacrament
        </legend>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="openingHymnNumber"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Opening Hymn #
            </label>
            <input
              id="openingHymnNumber"
              name="openingHymnNumber"
              type="number"
              required
              min={1}
              max={999}
              defaultValue={initialData?.openingHymn.number ?? ''}
              aria-describedby="openingHymnNumber-error"
              aria-invalid={Boolean(state.errors?.openingHymnNumber)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <FieldError
              id="openingHymnNumber-error"
              messages={state.errors?.openingHymnNumber}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="openingHymnTitle"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Opening Hymn Title
            </label>
            <input
              id="openingHymnTitle"
              name="openingHymnTitle"
              type="text"
              required
              placeholder="e.g., The Morning Breaks"
              defaultValue={initialData?.openingHymn.title ?? ''}
              aria-describedby="openingHymnTitle-error"
              aria-invalid={Boolean(state.errors?.openingHymnTitle)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <FieldError
              id="openingHymnTitle-error"
              messages={state.errors?.openingHymnTitle}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="openingPrayer"
            className="block text-sm font-semibold text-slate-800 mb-1"
          >
            Invocation (Opening Prayer)
          </label>
          <input
            id="openingPrayer"
            name="openingPrayer"
            type="text"
            required
            placeholder="e.g., Sister Hannah Lee"
            defaultValue={initialData?.openingPrayer ?? ''}
            aria-describedby="openingPrayer-error"
            aria-invalid={Boolean(state.errors?.openingPrayer)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <FieldError
            id="openingPrayer-error"
            messages={state.errors?.openingPrayer}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="sacramentHymnNumber"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Sacrament Hymn #
            </label>
            <input
              id="sacramentHymnNumber"
              name="sacramentHymnNumber"
              type="number"
              min={0}
              max={999}
              defaultValue={initialData?.sacramentHymn.number ?? 0}
              aria-describedby="sacramentHymnNumber-error"
              aria-invalid={Boolean(state.errors?.sacramentHymnNumber)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <FieldError
              id="sacramentHymnNumber-error"
              messages={state.errors?.sacramentHymnNumber}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="sacramentHymnTitle"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Sacrament Hymn Title
            </label>
            <input
              id="sacramentHymnTitle"
              name="sacramentHymnTitle"
              type="text"
              placeholder="e.g., While of These Emblems We Partake"
              defaultValue={initialData?.sacramentHymn.title ?? ''}
              aria-describedby="sacramentHymnTitle-error"
              aria-invalid={Boolean(state.errors?.sacramentHymnTitle)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <FieldError
              id="sacramentHymnTitle-error"
              messages={state.errors?.sacramentHymnTitle}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="border-t border-slate-200 pt-4 space-y-4">
        <legend className="text-sm font-bold text-slate-900 px-1">
          Program &amp; Business
        </legend>

        <div>
          <label
            htmlFor="speakersText"
            className="block text-sm font-semibold text-slate-800 mb-1"
          >
            Speakers &amp; Musical Numbers (one per line: Name | Topic |
            speaker or musical-number)
          </label>
          <textarea
            id="speakersText"
            name="speakersText"
            rows={4}
            placeholder="Sister Elena Gomez | Faith in Jesus Christ | speaker&#10;Ward Choir | Be Still, My Soul | musical-number"
            defaultValue={defaultSpeakers}
            aria-describedby="speakersText-error"
            aria-invalid={Boolean(state.errors?.speakersText)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <FieldError
            id="speakersText-error"
            messages={state.errors?.speakersText}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="announcementsText"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Announcements (one per line)
            </label>
            <textarea
              id="announcementsText"
              name="announcementsText"
              rows={3}
              placeholder="Ward temple night on Friday at 7:00 PM"
              defaultValue={defaultAnnouncements}
              aria-describedby="announcementsText-error"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <FieldError
              id="announcementsText-error"
              messages={state.errors?.announcementsText}
            />
          </div>

          <div>
            <label
              htmlFor="wardBusinessText"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Ward Business (one item per line)
            </label>
            <textarea
              id="wardBusinessText"
              name="wardBusinessText"
              rows={3}
              placeholder="Sustaining of new Primary teacher"
              defaultValue={defaultWardBusiness}
              aria-describedby="wardBusinessText-error"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <FieldError
              id="wardBusinessText-error"
              messages={state.errors?.wardBusinessText}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            id="stakeBusiness"
            name="stakeBusiness"
            type="checkbox"
            defaultChecked={initialData?.stakeBusiness ?? false}
            aria-describedby="stakeBusiness-error"
            className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
          />
          <label
            htmlFor="stakeBusiness"
            className="text-sm font-medium text-slate-800"
          >
            Include Stake Business
          </label>
          <FieldError
            id="stakeBusiness-error"
            messages={state.errors?.stakeBusiness}
          />
        </div>
      </fieldset>

      <fieldset className="border-t border-slate-200 pt-4 space-y-4">
        <legend className="text-sm font-bold text-slate-900 px-1">
          Closing
        </legend>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="closingHymnNumber"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Closing Hymn #
            </label>
            <input
              id="closingHymnNumber"
              name="closingHymnNumber"
              type="number"
              required
              min={1}
              max={999}
              defaultValue={initialData?.closingHymn.number ?? ''}
              aria-describedby="closingHymnNumber-error"
              aria-invalid={Boolean(state.errors?.closingHymnNumber)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <FieldError
              id="closingHymnNumber-error"
              messages={state.errors?.closingHymnNumber}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="closingHymnTitle"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Closing Hymn Title
            </label>
            <input
              id="closingHymnTitle"
              name="closingHymnTitle"
              type="text"
              required
              placeholder="e.g., God Be with You Till We Meet Again"
              defaultValue={initialData?.closingHymn.title ?? ''}
              aria-describedby="closingHymnTitle-error"
              aria-invalid={Boolean(state.errors?.closingHymnTitle)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <FieldError
              id="closingHymnTitle-error"
              messages={state.errors?.closingHymnTitle}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="closingPrayer"
            className="block text-sm font-semibold text-slate-800 mb-1"
          >
            Benediction (Closing Prayer)
          </label>
          <input
            id="closingPrayer"
            name="closingPrayer"
            type="text"
            required
            placeholder="e.g., Brother Nathan Brooks"
            defaultValue={initialData?.closingPrayer ?? ''}
            aria-describedby="closingPrayer-error"
            aria-invalid={Boolean(state.errors?.closingPrayer)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <FieldError
            id="closingPrayer-error"
            messages={state.errors?.closingPrayer}
          />
        </div>
      </fieldset>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
        <Link
          href="/meetings"
          className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-md transition-colors cursor-pointer"
        >
          {isPending ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}