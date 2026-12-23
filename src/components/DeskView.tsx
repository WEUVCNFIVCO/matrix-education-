import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { RP_CRITERIA, RP_STAGES, WEBINARS } from '../data/catalog';
import type {
  EnquiryRecord,
  OnlineMeetRecord,
  RpProgressState,
  ViewId,
} from '../types';

interface DeskViewProps {
  meets: OnlineMeetRecord[];
  onCancelMeet: (id: string) => void;
  onUpdateMeetNote: (id: string, note: string) => void;
  registeredWebinarIds: string[];
  onCancelWebinar: (id: string) => void;
  rpProgress: RpProgressState;
  enquiries: EnquiryRecord[];
  onNavigate: (view: ViewId) => void;
}

export function DeskView({
  meets,
  onCancelMeet,
  onUpdateMeetNote,
  registeredWebinarIds,
  onCancelWebinar,
  rpProgress,
  enquiries,
  onNavigate,
}: DeskViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNote, setEditNote] = useState('');

  const activeMeets = meets.filter((m) => m.status === 'requested');
  const reservedWebinars = WEBINARS.filter((w) =>
    registeredWebinarIds.includes(w.id),
  );

  const totalMilestones = RP_STAGES.reduce((sum, s) => sum + s.milestones.length, 0);
  const totalChecks = RP_CRITERIA.reduce((sum, c) => sum + c.checks.length, 0);
  const targetWords = rpProgress.format === 'written_3000' ? 3000 : 2000;

  const startEdit = (meet: OnlineMeetRecord) => {
    setEditingId(meet.id);
    setEditNote(meet.goalNote);
  };

  const commitEdit = (id: string) => {
    const trimmed = editNote.trim();
    if (trimmed.length >= 5) {
      onUpdateMeetNote(id, trimmed);
    }
    setEditingId(null);
  };

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12 md:py-16 space-y-16">
      <header className="pb-10 border-b border-[#163828]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
            Saved Activity &amp; Notes
          </p>
          <h1 className="font-display text-[clamp(2.35rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#163828]">
            My Desk
          </h1>
          <p className="text-[15px] text-[#3A4A42] max-w-xl">
            Your online meet requests, webinar RSVPs, Reflective Project progress,
            and enquiries stored locally in this browser.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('meets')}
          className="px-5 py-2.5 bg-[#163828] hover:bg-[#0F281C] text-[#F7F3EA] text-[13px] font-medium whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
        >
          Request online meet
        </button>
      </header>

      {/* 1. Online Meet Requests */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between border-b border-[#CFC7B6] pb-3">
          <h2 className="font-display text-[30px] font-medium text-[#18221D]">
            Requested Online Meets
          </h2>
          <span className="font-mono text-[12px] text-[#4C5C53] tabular-nums">
            {activeMeets.length} active
          </span>
        </div>

        {activeMeets.length === 0 ? (
          <div className="py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2DCCF]">
            <p className="text-[14px] text-[#4C5C53]">
              No one-on-one online meets requested yet.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('meets')}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#163828] border-b border-[#163828] pb-0.5 cursor-pointer self-start"
            >
              Request an online meet
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#CFC7B6] border-b border-[#CFC7B6]">
            {activeMeets.map((meet) => (
              <div
                key={meet.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <p className="text-[13px] font-medium text-[#163828]">
                    {meet.region} · {meet.dayWindow}
                  </p>
                  <p className="font-mono text-[11px] text-[#4C5C53] tabular-nums">
                    Requested {meet.createdAt}
                  </p>
                </div>

                <div className="md:col-span-6 space-y-2">
                  <p className="font-display text-[24px] font-medium text-[#18221D]">
                    {meet.focus}
                  </p>
                  <p className="text-[12px] text-[#4C5C53]">
                    {meet.crsTrack} · {meet.studentYear}
                  </p>

                  {editingId === meet.id ? (
                    <div className="pt-2 space-y-2">
                      <textarea
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        rows={2}
                        className="w-full p-2.5 bg-[#FCFBF7] border border-[#CFC7B6] text-[13px] text-[#18221D]"
                      />
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => commitEdit(meet.id)}
                          className="px-3.5 py-1.5 bg-[#163828] text-[#F7F3EA] text-[12px] font-medium cursor-pointer"
                        >
                          Save note
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="text-[12px] text-[#4C5C53] hover:text-[#18221D] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[14px] text-[#3A4A42] pt-1">“{meet.goalNote}”</p>
                  )}
                </div>

                <div className="md:col-span-3 md:text-right flex md:flex-col md:items-end gap-3 text-[12px] font-medium">
                  <button
                    type="button"
                    onClick={() => startEdit(meet)}
                    className="text-[#163828] underline underline-offset-4 cursor-pointer"
                  >
                    Edit agenda
                  </button>
                  <button
                    type="button"
                    onClick={() => onCancelMeet(meet.id)}
                    className="text-[#7D2B1D] underline underline-offset-4 cursor-pointer"
                  >
                    Cancel request
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2. Reflective Project Summary */}
      <section className="border border-[#CFC7B6] bg-[#FCFBF7] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
            Reflective Project Snapshot · {rpProgress.selectedTrack}
          </p>
          <h2 className="font-display text-[28px] font-medium text-[#18221D]">
            {rpProgress.completedMilestones.length} of {totalMilestones} milestones completed
          </h2>
          <p className="font-mono text-[12px] text-[#4C5C53] tabular-nums">
            Draft word count: {rpProgress.wordCount.toLocaleString()} /{' '}
            {targetWords.toLocaleString()} · {rpProgress.checkedCriteria.length}/{totalChecks}{' '}
            Criteria A–E checks
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('reflective')}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#163828] text-[#163828] hover:bg-[#163828] hover:text-[#F7F3EA] text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          Return to coaching desk
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>

      {/* 3. Webinar RSVPs */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between border-b border-[#CFC7B6] pb-3">
          <h2 className="font-display text-[30px] font-medium text-[#18221D]">
            Registered Webinars
          </h2>
          <span className="font-mono text-[12px] text-[#4C5C53] tabular-nums">
            {reservedWebinars.length} saved
          </span>
        </div>

        {reservedWebinars.length === 0 ? (
          <div className="py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2DCCF]">
            <p className="text-[14px] text-[#4C5C53]">
              No online webinar RSVPs recorded yet.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('webinars')}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#163828] border-b border-[#163828] pb-0.5 cursor-pointer self-start"
            >
              Explore online webinars
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#CFC7B6] border-b border-[#CFC7B6]">
            {reservedWebinars.map((webinar) => (
              <div
                key={webinar.id}
                className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="font-mono text-[12px] text-[#836E42]">
                    {webinar.topicTag} · {webinar.formatLabel}
                  </p>
                  <p className="font-display text-[24px] font-medium text-[#18221D]">
                    {webinar.title}
                  </p>
                  <p className="text-[13px] text-[#4C5C53]">{webinar.scheduleLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onCancelWebinar(webinar.id)}
                  className="text-[12px] font-medium text-[#7D2B1D] underline underline-offset-4 cursor-pointer self-start md:self-auto"
                >
                  Cancel RSVP
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Submitted Family Enquiries */}
      {enquiries.length > 0 ? (
        <section className="space-y-5">
          <div className="flex items-baseline justify-between border-b border-[#CFC7B6] pb-3">
            <h2 className="font-display text-[30px] font-medium text-[#18221D]">
              Submitted Family Enquiries
            </h2>
            <span className="font-mono text-[12px] text-[#4C5C53] tabular-nums">
              {enquiries.length} recorded
            </span>
          </div>

          <div className="divide-y divide-[#CFC7B6] border-b border-[#CFC7B6]">
            {enquiries.map((enq) => (
              <div key={enq.id} className="py-6 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-[22px] font-medium text-[#18221D]">
                    {enq.programmeInterest}: {enq.fullName}
                  </p>
                  <span className="font-mono text-[12px] text-[#4C5C53] tabular-nums">
                    Ref {enq.id.slice(-6).toUpperCase()} · {enq.submittedAt}
                  </span>
                </div>
                <p className="text-[12px] text-[#4C5C53]">
                  {enq.studentYear} · {enq.crsProvider} · {enq.region} · {enq.email}
                </p>
                <p className="text-[14px] text-[#3A4A42] pt-1 max-w-3xl">{enq.message}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
