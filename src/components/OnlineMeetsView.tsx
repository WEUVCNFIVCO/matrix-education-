import { useEffect, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import {
  ADVISORY_FOCUSES,
  CLIENT_REGIONS,
  CRS_TRACKS,
  DAY_WINDOWS,
  EDITORIAL_IMAGES,
  PRACTICE_PILLARS,
} from '../data/catalog';
import type {
  AdvisoryFocus,
  ClientRegion,
  DayWindow,
  OnlineMeetRecord,
  ViewId,
} from '../types';
import { EditorialImage } from './EditorialImage';

interface OnlineMeetsViewProps {
  initialFocus?: AdvisoryFocus | null;
  onClearInitialFocus: () => void;
  meets: OnlineMeetRecord[];
  onAddMeet: (record: OnlineMeetRecord) => void;
  onNavigate: (view: ViewId) => void;
}

const YEAR_OPTIONS = [
  'Pre-CP Transition (Year 11 / Grade 10)',
  'CP Year 1 (Year 12 / Grade 11)',
  'CP Year 2 (Year 13 / Grade 12)',
];

export function OnlineMeetsView({
  initialFocus,
  onClearInitialFocus,
  meets,
  onAddMeet,
  onNavigate,
}: OnlineMeetsViewProps) {
  const [focus, setFocus] = useState<AdvisoryFocus>('Initial Family Consultation');
  const [region, setRegion] = useState<ClientRegion>('India');
  const [dayWindow, setDayWindow] = useState<DayWindow>('Weekday Evening');
  const [crsTrack, setCrsTrack] = useState<string>(CRS_TRACKS[0]);
  const [studentYear, setStudentYear] = useState<string>(YEAR_OPTIONS[1]);
  const [goalNote, setGoalNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedMeet, setConfirmedMeet] = useState<OnlineMeetRecord | null>(null);

  useEffect(() => {
    if (initialFocus) {
      setFocus(initialFocus);
      setConfirmedMeet(null);
      onClearInitialFocus();
    }
  }, [initialFocus, onClearInitialFocus]);

  const activeMeetsCount = meets.filter((m) => m.status === 'requested').length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = goalNote.trim();
    if (trimmed.length < 12) {
      setError('Please include a brief note on your pathway or main question (at least 12 characters).');
      return;
    }

    const record: OnlineMeetRecord = {
      id: `mt-${Date.now()}`,
      focus,
      region,
      dayWindow,
      crsTrack,
      studentYear,
      goalNote: trimmed,
      status: 'requested',
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    onAddMeet(record);
    setConfirmedMeet(record);
    setGoalNote('');
    setError(null);
  };

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12 md:py-16 space-y-16">
      {/* Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#163828]/25 items-end">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
            Online Sessions · India, Gulf &amp; Dubai
          </p>
          <h1 className="font-display text-[clamp(2.35rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#163828]">
            One-on-one online meets, handled directly.
          </h1>
          <p className="text-[15px] leading-[1.68] text-[#2F4238] max-w-[56ch]">
            Every advisory call is conducted online by Matrix Education, focused
            strictly on your candidate’s Career-related Study, DP load, and
            Reflective Project progress. There are no account managers or handed-off
            tutors.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
          <EditorialImage
            src={EDITORIAL_IMAGES.greenCourtyard}
            alt="Warm cream plaster wall intersecting deep pine green vertical timber slats with parallel daylight shadows"
            aspectClass="aspect-[16/9]"
            className="w-full max-w-md"
          />
          {activeMeetsCount > 0 ? (
            <button
              type="button"
              onClick={() => onNavigate('desk')}
              className="text-[13px] font-medium text-[#163828] underline underline-offset-4 hover:text-[#0F281C] cursor-pointer tabular-nums"
            >
              View {activeMeetsCount} online meet request{activeMeetsCount > 1 ? 's' : ''} in My Desk
            </button>
          ) : null}
        </div>
      </section>

      {/* Practice Areas + Request Desk */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Practice Pillars */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-2">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
              What We Cover Online
            </p>
            <h2 className="font-display text-[32px] font-medium leading-[1.12] text-[#18221D]">
              Direct counsel across three pillars.
            </h2>
          </div>

          <div className="divide-y divide-[#CFC7B6] border-t border-b border-[#CFC7B6]">
            {PRACTICE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-6 space-y-2.5">
                <p className="font-mono text-[11px] text-[#836E42] tabular-nums">
                  {pillar.index}.
                </p>
                <h3 className="font-display text-[24px] font-medium text-[#18221D]">
                  {pillar.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#3A4A42]">
                  {pillar.summary}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFocus(pillar.focus);
                    setConfirmedMeet(null);
                  }}
                  className="text-[12px] font-medium text-[#163828] border-b border-[#163828] pb-0.5 hover:text-[#0F281C] cursor-pointer"
                >
                  Select for online meet
                </button>
              </div>
            ))}
          </div>

          <p className="text-[13px] leading-relaxed text-[#4C5C53]">
            Physically based in India. Primary advisory focus covers India and the
            Gulf &amp; Dubai, with select international families accommodated online
            by enquiry.
          </p>
        </div>

        {/* Right: Request Form */}
        <div className="lg:col-span-7">
          {confirmedMeet ? (
            <div className="border border-[#CFC7B6] bg-[#FCFBF7] p-8 md:p-10 space-y-6">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#163828] mt-1 shrink-0" aria-hidden="true" />
                <div className="space-y-2">
                  <h2 className="font-display text-[30px] leading-tight text-[#163828]">
                    Online meet request saved
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#3A4A42]">
                    Your request for{' '}
                    <span className="font-medium text-[#18221D]">{confirmedMeet.focus}</span>{' '}
                    ({confirmedMeet.region} · {confirmedMeet.dayWindow}) has been added to
                    My Desk. Exact meeting links and calendar confirmations are shared
                    directly.
                  </p>
                  <p className="text-[13px] text-[#4C5C53] pt-2">
                    Saved agenda: “{confirmedMeet.goalNote}”
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-[#CFC7B6]">
                <button
                  type="button"
                  onClick={() => onNavigate('desk')}
                  className="px-5 py-2.5 bg-[#163828] hover:bg-[#0F281C] text-[#F7F3EA] text-[13px] font-medium cursor-pointer"
                >
                  Open My Desk
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmedMeet(null)}
                  className="text-[13px] font-medium text-[#163828] underline underline-offset-4 cursor-pointer"
                >
                  Request another meet
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#CFC7B6] bg-[#FCFBF7] p-8 md:p-10 space-y-6"
            >
              <div className="pb-4 border-b border-[#E2DCCF] space-y-1">
                <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
                  Request an Online Meet
                </p>
                <h2 className="font-display text-[30px] font-medium text-[#18221D]">
                  Share your focus and region.
                </h2>
              </div>

              <div className="space-y-2.5">
                <p className="text-[13px] font-medium text-[#18221D]">Advisory focus</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ADVISORY_FOCUSES.map((item) => {
                    const active = focus === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFocus(item)}
                        className={`px-3.5 py-2.5 border text-left text-[13px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#163828] border-[#163828] text-[#F7F3EA]'
                            : 'bg-[#F7F3EA] border-[#CFC7B6] text-[#2F3E36] hover:border-[#163828]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-[#18221D]">Region</span>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as ClientRegion)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D]"
                  >
                    {CLIENT_REGIONS.map((reg) => (
                      <option key={reg} value={reg}>
                        {reg}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-[#18221D]">
                    Preferred window
                  </span>
                  <select
                    value={dayWindow}
                    onChange={(e) => setDayWindow(e.target.value as DayWindow)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D]"
                  >
                    {DAY_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-[#18221D]">
                    Career-related Study
                  </span>
                  <select
                    value={crsTrack}
                    onChange={(e) => setCrsTrack(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D]"
                  >
                    {CRS_TRACKS.map((track) => (
                      <option key={track} value={track}>
                        {track}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-[#18221D]">
                    Programme year
                  </span>
                  <select
                    value={studentYear}
                    onChange={(e) => setStudentYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D]"
                  >
                    {YEAR_OPTIONS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-[13px] font-medium text-[#18221D]">
                  Agenda or main question
                </span>
                <textarea
                  value={goalNote}
                  onChange={(e) => setGoalNote(e.target.value)}
                  rows={4}
                  maxLength={600}
                  placeholder="Share upcoming coursework deadlines, Reflective Project topic doubts, or university questions."
                  className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D] placeholder:text-[#76847C] resize-y"
                  required
                />
              </label>

              {error ? (
                <p role="alert" className="text-[13px] text-[#7D2B1D] font-medium">
                  {error}
                </p>
              ) : null}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[12px] text-[#4C5C53]">
                  One-on-one online video meet · Fees discussed on the initial call.
                </p>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#163828] hover:bg-[#0F281C] text-[#F7F3EA] text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Save meet request
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
