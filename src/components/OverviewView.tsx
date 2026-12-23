import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  EDITORIAL_IMAGES,
  FAMILY_FAQS,
  INTEGRITY_COVENANT,
  PRACTICE_PILLARS,
  PROGRAMME_TIERS,
  WHO_WE_ADVISE,
} from '../data/catalog';
import type { AdvisoryFocus, EnquiryRecord, ViewId } from '../types';
import { EditorialImage } from './EditorialImage';
import { EnquiryForm } from './EnquiryForm';

interface OverviewViewProps {
  onNavigate: (view: ViewId) => void;
  onRequestMeetFocus: (focus: AdvisoryFocus) => void;
  onSelectProgrammeEnquiry: (programmeTitle: string) => void;
  onSubmitEnquiry: (record: EnquiryRecord) => void;
  prefillProgramme?: string;
}

export function OverviewView({
  onNavigate,
  onRequestMeetFocus,
  onSelectProgrammeEnquiry,
  onSubmitEnquiry,
  prefillProgramme,
}: OverviewViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      {/* 1. Editorial Hero Split */}
      <section className="max-w-[1200px] mx-auto px-6 pt-12 pb-10 md:pt-16 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div className="space-y-6">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#163828]">
                IBCP Advisory &amp; Mentorship · Based in India
              </p>
              <h1 className="font-display text-[clamp(2.55rem,4.3vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#163828]">
                One-on-one counsel for the IB Career-related Programme.
              </h1>
              <p className="text-[16px] leading-[1.65] text-[#2F4238] max-w-[44ch]">
                An independent, specialist advisory based in India. Working primarily
                with families across India and the Gulf &amp; Dubai through
                one-on-one online meets and focused webinars covering Reflective
                Project supervision, CRS coursework pacing, and university framing.
              </p>
            </div>

            <div className="pt-8 lg:pt-10 space-y-5">
              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onSelectProgrammeEnquiry('Ongoing IBCP Mentorship')}
                  className="px-6 py-3 bg-[#163828] hover:bg-[#0F281C] text-[#F7F3EA] text-[14px] font-medium tracking-[0.015em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Enquire
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('meets')}
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#163828] border-b border-[#163828] pb-0.5 hover:text-[#0F281C] hover:border-[#0F281C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request an online meet
                  <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                </button>
              </div>
              <p className="font-mono text-[12px] text-[#3E5247]">
                Online delivery only · Fees discussed on an initial call
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <EditorialImage
              src={EDITORIAL_IMAGES.archColonnade}
              alt="Sunlit ivory plaster arches meeting deep forest green vertical paneling in architectural perspective"
              caption="Dedicated one-on-one guidance across IBCP coursework, Reflective Project rigour, and progression planning."
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
              className="w-full flex flex-col"
            />
          </div>
        </div>

        {/* Hairline Scope Strip */}
        <div className="mt-12 pt-5 border-t border-[#163828]/25 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[13px] font-medium text-[#163828]">
          <span>Physically Based in India</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#836E42]">·</span>
          <span>Serving India, Gulf &amp; Dubai</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#836E42]">·</span>
          <span>Online Meets &amp; Webinars</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#836E42]">·</span>
          <span>Pearson BTEC, SCAD &amp; DP Pacing</span>
        </div>
      </section>

      {/* 2. The Programme Reality (Rich Sage-Cream Band) */}
      <section className="border-t border-[#163828]/20 bg-[#E3EAE3]">
        <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#163828]">
                The Programme Reality
              </p>
              <h2 className="font-display text-[36px] md:text-[42px] font-medium leading-[1.1] text-[#163828]">
                Why standard IB tutoring misses the CP entirely.
              </h2>
              <EditorialImage
                src={EDITORIAL_IMAGES.linenBrass}
                alt="Layered forest green bookcloth linen, deckle-edge ivory cotton paper, and brushed brass bar"
                aspectClass="aspect-[4/3]"
                className="pt-2"
              />
            </div>

            <div className="lg:col-span-8 lg:pl-8 divide-y divide-[#163828]/20 border-t border-[#163828]/20 lg:border-t-0">
              <article className="py-8 first:pt-0 space-y-3">
                <p className="font-mono text-[12px] text-[#836E42] tabular-nums">01.</p>
                <h3 className="font-display text-[28px] font-medium text-[#18221D]">
                  Ending the Reflective Project “supervision lottery”
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#3A4A42] max-w-[62ch]">
                  Most candidates receive a school supervisor managing unrelated
                  Diploma classes with little time for vocational research. Without
                  rigorous challenge early on, essays drift into descriptive career
                  reports instead of a defensible ethical dilemma anchored to Criteria
                  A–E and the three mandatory RPPF reflections.
                </p>
              </article>

              <article className="py-8 space-y-3">
                <p className="font-mono text-[12px] text-[#836E42] tabular-nums">02.</p>
                <h3 className="font-display text-[28px] font-medium text-[#18221D]">
                  Avoiding BTEC resubmission caps and studio collisions
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#3A4A42] max-w-[62ch]">
                  Unlike the six-exam Diploma, Pearson BTEC units run on continuous
                  assessment with narrow resubmission rules, while SCAD and art
                  pathways demand heavy studio hours right when DP mocks arrive.
                  Consistent term planning keeps first submissions on schedule.
                </p>
              </article>

              <article className="py-8 last:pb-0 space-y-3">
                <p className="font-mono text-[12px] text-[#836E42] tabular-nums">03.</p>
                <h3 className="font-display text-[28px] font-medium text-[#18221D]">
                  Framing hybrid IBCP transcripts clearly for universities
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#3A4A42] max-w-[62ch]">
                  Universities across the UK, US, Europe, and increasingly the Gulf
                  and Asia recognise the IBCP, yet admissions reviewers can misread
                  two or three DP subjects when vocational credits are left
                  unexplained. Clear equivalency framing starts in Year 1.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How Our Practice Works */}
      <section className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#163828]/25">
          <div className="space-y-3 max-w-xl">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
              The Advisory Practice
            </p>
            <h2 className="font-display text-[36px] md:text-[42px] font-medium leading-[1.1] text-[#163828]">
              Direct, unlayered counsel. Never a bloated marketplace.
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#3E5247]">
              We operate deliberately lean. Families work directly with Matrix
              Education across three focused practice areas, delivered online.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('meets')}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#163828] border-b border-[#163828] pb-0.5 hover:text-[#0F281C] whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            Request an online meet
            <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-[#CFC7B6]">
          {PRACTICE_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="py-9 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <div className="md:col-span-4 space-y-1.5">
                <p className="font-mono text-[12px] text-[#836E42] tabular-nums">
                  {pillar.index}.
                </p>
                <h3 className="font-display text-[28px] font-medium text-[#18221D]">
                  {pillar.title}
                </h3>
              </div>
              <div className="md:col-span-5 space-y-2">
                <p className="text-[14px] leading-relaxed text-[#3A4A42]">
                  {pillar.summary}
                </p>
                <p className="text-[12px] text-[#4C5C53]">{pillar.scopeNote}</p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <button
                  type="button"
                  onClick={() => onRequestMeetFocus(pillar.focus)}
                  className="text-[13px] font-medium text-[#163828] border-b border-[#163828] pb-0.5 hover:text-[#0F281C] whitespace-nowrap cursor-pointer"
                >
                  Discuss online
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Dark Forest-Green Contrast Band: Engagement Scopes & Academic Integrity */}
      <section className="bg-[#163828] text-[#F7F3EA]">
        <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F7F3EA]/20">
            <div className="space-y-3 max-w-xl">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#D7C49E]">
                Engagement Scopes
              </p>
              <h2 className="font-display text-[36px] md:text-[42px] font-medium leading-[1.1] text-[#F7F3EA]">
                Structured around the family’s exact need.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('programmes')}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#F7F3EA] border-b border-[#F7F3EA]/60 pb-0.5 hover:border-[#F7F3EA] whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              Inspect Year 1 &amp; Year 2 pacing map
              <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-b border-[#F7F3EA]/20">
            {PROGRAMME_TIERS.map((tier, idx) => (
              <div
                key={tier.id}
                className={`py-10 flex flex-col justify-between gap-8 ${
                  idx > 0
                    ? 'border-t md:border-t-0 md:border-l border-[#F7F3EA]/20 md:pl-8'
                    : ''
                } ${idx < 2 ? 'md:pr-8' : ''}`}
              >
                <div className="space-y-4">
                  <p className="font-mono text-[12px] text-[#D7C49E] tabular-nums">
                    {tier.index}.
                  </p>
                  <h3 className="font-display text-[28px] font-medium leading-tight text-[#F7F3EA]">
                    {tier.title}
                  </h3>
                  <p className="text-[13px] text-[#E6E0D3]/85">{tier.cadence}</p>
                  <p className="text-[14px] leading-relaxed text-[#E6E0D3]">
                    {tier.summary}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-[12px] text-[#D7C49E]">{tier.feeNote}</p>
                  <button
                    type="button"
                    onClick={() => onSelectProgrammeEnquiry(tier.title)}
                    className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F7F3EA] border-b border-[#D7C49E] pb-1 hover:text-[#D7C49E] transition-colors cursor-pointer"
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Integrity Covenant */}
          <div className="pt-12 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4 space-y-2">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#D7C49E]">
                Academic Integrity Covenant
              </p>
              <h3 className="font-display text-[26px] text-[#F7F3EA]">
                Mentorship, never ghostwriting.
              </h3>
            </div>
            <div className="md:col-span-4 space-y-2.5 text-[13px] leading-relaxed text-[#E6E0D3]">
              <p className="font-medium text-[#F7F3EA] pb-1">What our practice provides</p>
              {INTEGRITY_COVENANT.willDo.slice(0, 3).map((item) => (
                <p key={item} className="pb-2 border-b border-[#F7F3EA]/15 last:border-b-0">
                  {item}
                </p>
              ))}
            </div>
            <div className="md:col-span-4 space-y-2.5 text-[13px] leading-relaxed text-[#E6E0D3]">
              <p className="font-medium text-[#F7F3EA] pb-1">What we strictly refuse</p>
              {INTEGRITY_COVENANT.willNotDo.slice(0, 3).map((item) => (
                <p key={item} className="pb-2 border-b border-[#F7F3EA]/15 last:border-b-0">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dual Editorial Preview: Reflective Project Desk & Online Webinars */}
      <section className="bg-[#E8EFE8] border-b border-[#163828]/20">
        <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
            <div className="flex flex-col justify-between space-y-6 pb-8 border-b border-[#163828]/25">
              <div className="space-y-5">
                <EditorialImage
                  src={EDITORIAL_IMAGES.marblePine}
                  alt="Dark veined forest green marble meeting honed cream travertine stone along a crisp seam"
                  aspectClass="aspect-[4/3]"
                />
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#163828]">
                Interactive Coaching Tool
              </p>
              <h3 className="font-display text-[32px] font-medium leading-[1.15] text-[#163828]">
                Reflective Project Desk &amp; Ethical Dilemma Refiner
              </h3>
              <p className="text-[15px] leading-[1.65] text-[#2F4238]">
                Compare weak descriptive topics against moderated ethical dilemmas
                across five CRS pathways, track official Criteria A–E checks, and
                keep notes ahead of all three RPPF supervisor sessions.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('reflective')}
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#163828] border-b border-[#163828] pb-0.5 hover:text-[#0F281C] cursor-pointer"
              >
                Open Reflective Project desk
                <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-6 pb-8 border-b border-[#163828]/25">
            <div className="space-y-5">
              <EditorialImage
                src={EDITORIAL_IMAGES.glassShadow}
                alt="Fluted frosted glass with botanical shadow beside a deep racing green frame and ivory limewash wall"
                aspectClass="aspect-[4/3]"
              />
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#163828]">
                Live Online Briefings
              </p>
              <h3 className="font-display text-[32px] font-medium leading-[1.15] text-[#163828]">
                Focused IBCP Webinars for Families &amp; Candidates
              </h3>
              <p className="text-[15px] leading-[1.65] text-[#2F4238]">
                Direct online sessions unpacking ethical-dilemma framing, university
                recognition across the UK, US, and Gulf, BTEC resubmission pacing,
                and the five official IBO PPS themes.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('webinars')}
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#163828] border-b border-[#163828] pb-0.5 hover:text-[#0F281C] cursor-pointer"
              >
                Explore online webinars
                <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
              </button>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 6. Who We Advise & Candid FAQ */}
      <section className="bg-[#F7F3EA]">
        <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24 space-y-20">
          {/* Who We Advise */}
          <div>
            <div className="pb-10 border-b border-[#163828]/20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42] mb-2">
                  Client Focus &amp; Reach
                </p>
                <h2 className="font-display text-[34px] md:text-[40px] font-medium leading-[1.12] text-[#163828]">
                  Who we advise.
                </h2>
              </div>
              <p className="font-mono text-[12px] text-[#3E5247]">
                Physically based in India · Primary reach: India &amp; Gulf
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
              {WHO_WE_ADVISE.map((item, idx) => (
                <div
                  key={item.index}
                  className={`py-10 flex flex-col justify-between gap-6 ${
                    idx > 0
                      ? 'border-t md:border-t-0 md:border-l border-[#163828]/20 md:pl-8'
                      : ''
                  } ${idx < 2 ? 'md:pr-8' : ''}`}
                >
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] text-[#836E42] tabular-nums">
                      {item.index}. {item.regionLabel}
                    </p>
                    <h3 className="font-display text-[28px] font-medium text-[#163828]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-[#2F4238]">
                      {item.description}
                    </p>
                  </div>
                  <p className="text-[12px] text-[#3E5247] pt-3 border-t border-[#163828]/20">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Candid FAQ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-[#163828]/20">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
                Questions Families Ask
              </p>
              <h2 className="font-display text-[34px] font-medium leading-[1.15] text-[#163828]">
                Straight answers before you enquire.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#163828]/20 border-t border-b border-[#163828]/20">
              {FAMILY_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="font-display text-[23px] font-medium leading-snug text-[#163828] group-hover:text-[#0F281C] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#163828] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <p className="pb-6 text-[15px] leading-[1.7] text-[#2F4238] max-w-[64ch]">
                        {faq.answer}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Confidential Family Enquiry (Soft Sage-Green Band) */}
      <section className="border-t border-[#163828]/20 bg-[#E3EAE3]">
        <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#163828]">
                Confidential Enquiries
              </p>
              <h2 className="font-display text-[36px] md:text-[42px] font-medium leading-[1.1] text-[#163828]">
                Begin with a direct conversation.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#2F4238] max-w-[44ch]">
                Share your region, Career-related Study provider, current year, and
                main priorities. We respond directly regarding fit, scope, and
                fees, with no sales scripts or obligation.
              </p>
              <div className="pt-2 space-y-2 text-[13px] font-medium text-[#163828]">
                <p>Based in India · Primary focus: India and Gulf &amp; Dubai</p>
                <p>Delivered via online video meets and webinars</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                id="family-enquiry"
                prefillProgramme={prefillProgramme}
                onSubmitEnquiry={onSubmitEnquiry}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
