import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { INTEGRITY_COVENANT, PACING_MAP, PROGRAMME_TIERS } from '../data/catalog';

interface ProgrammesViewProps {
  onSelectProgrammeEnquiry: (programmeTitle: string) => void;
}

export function ProgrammesView({ onSelectProgrammeEnquiry }: ProgrammesViewProps) {
  const [selectedYear, setSelectedYear] = useState<'year1' | 'year2'>('year1');

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12 md:py-16 space-y-20">
      {/* Header */}
      <section className="pb-12 border-b border-[#163828]/25 max-w-2xl space-y-4">
        <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
          Engagement Scopes &amp; Academic Year Map
        </p>
        <h1 className="font-display text-[clamp(2.35rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#163828]">
          Calm, structured online support built around the real IBCP calendar.
        </h1>
        <p className="text-[15px] leading-[1.68] text-[#2F4238]">
          Three clear ways to work with Matrix Education, all delivered online.
          Fees and terms are discussed directly following an initial consultation
          based on pathway scope and term length.
        </p>
      </section>

      {/* Three Engagement Scopes */}
      <section className="divide-y divide-[#CFC7B6] border-b border-[#CFC7B6]">
        {PROGRAMME_TIERS.map((tier) => (
          <article
            key={tier.id}
            className="py-12 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-[12px] text-[#836E42] tabular-nums">
                {tier.index}. {tier.bestFor}
              </p>
              <h2 className="font-display text-[34px] font-medium leading-[1.12] text-[#18221D]">
                {tier.title}
              </h2>
              <p className="text-[14px] font-medium text-[#163828]">{tier.cadence}</p>
              <p className="text-[13px] text-[#4C5C53]">{tier.feeNote}</p>
              <p className="text-[15px] leading-[1.68] text-[#3A4A42] pt-2">
                {tier.summary}
              </p>
            </div>

            <div className="lg:col-span-7 lg:pl-8 space-y-6">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#4C5C53]">
                Included in this scope
              </p>
              <ul className="space-y-3 text-[14px] leading-relaxed text-[#18221D]">
                {tier.includes.map((line) => (
                  <li key={line} className="pb-3 border-b border-[#163828]/15 last:border-b-0">
                    {line}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProgrammeEnquiry(tier.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#163828] hover:bg-[#0F281C] text-[#F7F3EA] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  {tier.ctaLabel}
                  <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* CP Year 1 / Year 2 Collision Pacing Map */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
              Illustrative Collision Map
            </p>
            <h2 className="font-display text-[34px] font-medium leading-[1.12] text-[#18221D]">
              Where vocational and DP deadlines typically overlap.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select IBCP Year"
            className="inline-flex border border-[#CFC7B6] bg-[#FCFBF7] shrink-0 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedYear === 'year1'}
              onClick={() => setSelectedYear('year1')}
              className={`px-4 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                selectedYear === 'year1'
                  ? 'bg-[#163828] text-[#F7F3EA]'
                  : 'text-[#3A4A42] hover:text-[#163828]'
              }`}
            >
              CP Year 1 (Year 12)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedYear === 'year2'}
              onClick={() => setSelectedYear('year2')}
              className={`px-4 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                selectedYear === 'year2'
                  ? 'bg-[#163828] text-[#F7F3EA]'
                  : 'text-[#3A4A42] hover:text-[#163828]'
              }`}
            >
              CP Year 2 (Year 13)
            </button>
          </div>
        </div>

        <div className="border-t border-b border-[#CFC7B6] divide-y divide-[#CFC7B6]">
          <div className="hidden md:grid grid-cols-12 gap-6 py-3.5 text-[12px] font-medium text-[#4C5C53]">
            <div className="col-span-2">Term</div>
            <div className="col-span-3">CRS / BTEC / SCAD</div>
            <div className="col-span-2">DP Courses</div>
            <div className="col-span-2">Reflective Project</div>
            <div className="col-span-3">Advisory Focus</div>
          </div>

          {PACING_MAP[selectedYear].map((row) => (
            <div
              key={row.term}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 text-[13px] leading-relaxed"
            >
              <div className="md:col-span-2 font-mono text-[12px] font-medium text-[#163828] tabular-nums">
                {row.term}
              </div>
              <div className="md:col-span-3 text-[#18221D]">
                <span className="md:hidden block text-[11px] font-medium text-[#836E42] mb-1">
                  CRS / BTEC / SCAD
                </span>
                {row.crsDeadline}
              </div>
              <div className="md:col-span-2 text-[#3A4A42]">
                <span className="md:hidden block text-[11px] font-medium text-[#836E42] mb-1">
                  DP Courses
                </span>
                {row.dpPressure}
              </div>
              <div className="md:col-span-2 text-[#3A4A42]">
                <span className="md:hidden block text-[11px] font-medium text-[#836E42] mb-1">
                  Reflective Project
                </span>
                {row.rpMilestone}
              </div>
              <div className="md:col-span-3 text-[#18221D] font-medium">
                <span className="md:hidden block text-[11px] font-medium text-[#836E42] mb-1">
                  Advisory Focus
                </span>
                {row.mentorFocus}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Integrity Covenant Full Detail */}
      <section className="bg-[#E3EAE3] border border-[#163828]/25 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#163828]">
              Academic Integrity Covenant
            </p>
            <h2 className="font-display text-[32px] font-medium leading-[1.15] text-[#163828]">
              Clear boundaries protect the candidate.
            </h2>
            <p className="text-[14px] leading-relaxed text-[#2F4238]">
              Every family aligns on our straightforward mentorship boundary before
              work begins. IB moderation relies on authentic student authorship.
            </p>
          </div>
          <div className="lg:col-span-4 space-y-3 text-[14px] leading-relaxed text-[#18221D]">
            <p className="font-medium text-[#163828]">Provided</p>
            <ul className="divide-y divide-[#163828]/15">
              {INTEGRITY_COVENANT.willDo.map((line) => (
                <li key={line} className="py-2 first:pt-0">{line}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 space-y-3 text-[14px] leading-relaxed text-[#2F4238]">
            <p className="font-medium text-[#7D2B1D]">Strictly excluded</p>
            <ul className="divide-y divide-[#163828]/15">
              {INTEGRITY_COVENANT.willNotDo.map((line) => (
                <li key={line} className="py-2 first:pt-0">{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
