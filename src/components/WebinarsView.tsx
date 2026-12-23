import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EDITORIAL_IMAGES, WEBINARS } from '../data/catalog';
import type { ViewId } from '../types';
import { EditorialImage } from './EditorialImage';

interface WebinarsViewProps {
  registeredWebinarIds: string[];
  onToggleWebinar: (webinarId: string) => void;
  onNavigate: (view: ViewId) => void;
}

const TOPIC_FILTERS = [
  'All topics',
  'Reflective Project',
  'University Recognition',
  'Coursework Pacing',
  'PPS Core',
];

export function WebinarsView({
  registeredWebinarIds,
  onToggleWebinar,
  onNavigate,
}: WebinarsViewProps) {
  const [selectedTopic, setSelectedTopic] = useState('All topics');
  const [expandedId, setExpandedId] = useState<string | null>(WEBINARS[0].id);

  const visibleWebinars = WEBINARS.filter(
    (w) => selectedTopic === 'All topics' || w.topicTag === selectedTopic,
  );

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12 md:py-16 space-y-12">
      {/* Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#163828]/25 items-end">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
            Online Briefings · Candidates &amp; Parents
          </p>
          <h1 className="font-display text-[clamp(2.35rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#163828]">
            Focused IBCP webinars.
          </h1>
          <p className="text-[15px] leading-[1.68] text-[#2F4238] max-w-[56ch]">
            Concise, live online briefings addressing the real friction points of
            the IB Career-related Programme for families across India, the Gulf
            &amp; Dubai, and select international enquiries. Session dates and
            meeting links are shared directly upon confirmation.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-3">
          <EditorialImage
            src={EDITORIAL_IMAGES.glassShadow}
            alt="Fluted architectural frosted glass framed in deep forest green with muted botanical shadows"
            aspectClass="aspect-[16/9]"
            className="w-full max-w-md"
          />
          {registeredWebinarIds.length > 0 ? (
            <button
              type="button"
              onClick={() => onNavigate('desk')}
              className="text-[13px] font-medium text-[#163828] underline underline-offset-4 hover:text-[#0F281C] cursor-pointer tabular-nums"
            >
              View {registeredWebinarIds.length} webinar RSVP
              {registeredWebinarIds.length > 1 ? 's' : ''} in My Desk
            </button>
          ) : null}
        </div>
      </section>

      {/* Topic Filter */}
      <div className="space-y-2 pb-4 border-b border-[#CFC7B6]">
        <p className="text-[12px] font-medium text-[#4C5C53]">Filter by topic</p>
        <div className="flex flex-wrap items-center gap-1.5">
          {TOPIC_FILTERS.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-2 text-[12px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#163828] border-[#163828] text-[#F7F3EA]'
                    : 'bg-[#FCFBF7] border-[#CFC7B6] text-[#2F3E36] hover:border-[#163828]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Webinar Ledger */}
      <div className="divide-y divide-[#CFC7B6] border-b border-[#CFC7B6]">
        {visibleWebinars.map((webinar) => {
          const isRegistered = registeredWebinarIds.includes(webinar.id);
          const isExpanded = expandedId === webinar.id;

          return (
            <article key={webinar.id} className="py-8 space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-3 space-y-1">
                  <p className="font-mono text-[12px] text-[#836E42] tabular-nums">
                    {webinar.index}. {webinar.topicTag}
                  </p>
                  <p className="text-[13px] font-medium text-[#18221D]">
                    {webinar.formatLabel}
                  </p>
                  <p className="text-[12px] text-[#4C5C53]">{webinar.scheduleLabel}</p>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <p className="text-[12px] font-medium text-[#163828]">
                    {webinar.audience}
                  </p>
                  <h2 className="font-display text-[28px] font-medium leading-tight text-[#18221D]">
                    {webinar.title}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[#3A4A42]">
                    {webinar.summary}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right flex flex-col lg:items-end gap-3">
                  <p className="font-mono text-[12px] text-[#4C5C53]">
                    {isRegistered ? 'Interest registered' : 'Online · Open for RSVP'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleWebinar(webinar.id)}
                    className={`px-5 py-2.5 text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isRegistered
                        ? 'bg-transparent border-[#163828] text-[#163828] hover:bg-[#E3EAE3]'
                        : 'bg-[#163828] border-[#163828] text-[#F7F3EA] hover:bg-[#0F281C]'
                    }`}
                  >
                    {isRegistered ? 'Cancel RSVP' : 'Register interest'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : webinar.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#3A4A42] hover:text-[#163828] cursor-pointer"
                  >
                    {isExpanded ? 'Hide agenda' : 'Inspect agenda'}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {isExpanded ? (
                <div className="lg:ml-[25%] border border-[#163828]/25 bg-[#E3EAE3] p-6 space-y-2.5 text-[13px] leading-relaxed">
                  <p className="font-medium text-[#163828]">Session outline</p>
                  <ul className="divide-y divide-[#163828]/15 text-[#2F4238]">
                    {webinar.agenda.map((point) => (
                      <li key={point} className="py-2 first:pt-0 last:pb-0">{point}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </main>
  );
}
