import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  CRS_TRACKS,
  DILEMMA_EXAMPLES,
  RP_CRITERIA,
  RP_STAGES,
  RPPF_CHECKPOINTS,
} from '../data/catalog';
import type { CrsTrack, RpFormat, RpProgressState } from '../types';

interface ReflectiveProjectViewProps {
  progress: RpProgressState;
  onUpdateProgress: (next: RpProgressState) => void;
  onBookRpTutor: () => void;
  onNotify: (msg: string) => void;
}

export function ReflectiveProjectView({
  progress,
  onUpdateProgress,
  onBookRpTutor,
  onNotify,
}: ReflectiveProjectViewProps) {
  const [activeStageId, setActiveStageId] = useState(RP_STAGES[0].id);
  const [draftNotes, setDraftNotes] = useState(progress.rppfNotes);
  const [wordCountInput, setWordCountInput] = useState(String(progress.wordCount));
  const [activeRppf, setActiveRppf] = useState<'initial' | 'interim' | 'final'>('initial');

  useEffect(() => {
    setDraftNotes(progress.rppfNotes);
  }, [progress.rppfNotes]);

  useEffect(() => {
    setWordCountInput(String(progress.wordCount));
  }, [progress.wordCount]);

  const currentDilemma =
    DILEMMA_EXAMPLES.find((d) => d.track === progress.selectedTrack) || DILEMMA_EXAMPLES[0];

  const activeStage = RP_STAGES.find((s) => s.id === activeStageId) || RP_STAGES[0];

  const totalMilestones = RP_STAGES.reduce((acc, s) => acc + s.milestones.length, 0);
  const doneMilestones = progress.completedMilestones.length;

  const totalChecks = RP_CRITERIA.reduce((acc, c) => acc + c.checks.length, 0);
  const doneChecks = progress.checkedCriteria.length;

  const targetWords = progress.format === 'written_3000' ? 3000 : 2000;
  const wordRatio = Math.min(100, Math.round((progress.wordCount / targetWords) * 100));

  const toggleMilestone = (id: string) => {
    const exists = progress.completedMilestones.includes(id);
    const completedMilestones = exists
      ? progress.completedMilestones.filter((item) => item !== id)
      : [...progress.completedMilestones, id];

    onUpdateProgress({
      ...progress,
      completedMilestones,
      lastSavedAt: new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const toggleCriterionCheck = (id: string) => {
    const exists = progress.checkedCriteria.includes(id);
    const checkedCriteria = exists
      ? progress.checkedCriteria.filter((item) => item !== id)
      : [...progress.checkedCriteria, id];

    onUpdateProgress({
      ...progress,
      checkedCriteria,
      lastSavedAt: new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const handleTrackChange = (track: CrsTrack) => {
    onUpdateProgress({ ...progress, selectedTrack: track });
  };

  const handleFormatChange = (format: RpFormat) => {
    onUpdateProgress({ ...progress, format });
  };

  const handleSaveWordCount = () => {
    const parsed = Math.max(0, Math.min(6000, Number(wordCountInput) || 0));
    setWordCountInput(String(parsed));
    onUpdateProgress({
      ...progress,
      wordCount: parsed,
      lastSavedAt: new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    onNotify(`Word count updated to ${parsed.toLocaleString()} words.`);
  };

  const handleSaveNotes = () => {
    onUpdateProgress({
      ...progress,
      rppfNotes: draftNotes,
      lastSavedAt: new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    onNotify('RPPF reflection notes saved locally in this browser.');
  };

  const currentCheckpoint =
    RPPF_CHECKPOINTS.find((c) => c.id === activeRppf) || RPPF_CHECKPOINTS[0];

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12 md:py-16 space-y-16">
      {/* Header */}
      <section className="pb-10 border-b border-[#163828]/25 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4 max-w-2xl">
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
            Official 50-Hour Core Component · Criteria A–E
          </p>
          <h1 className="font-display text-[clamp(2.35rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#163828]">
            Reflective Project Coaching Desk
          </h1>
          <p className="text-[15px] leading-[1.68] text-[#3A4A42]">
            Sharpen a vocational topic into a moderated ethical dilemma, track
            every stage against official IBO criteria, and draft authentic notes
            for your three mandatory RPPF supervisor reflections.
          </p>
        </div>

        <div className="flex flex-col lg:items-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookRpTutor}
            className="px-5 py-2.5 bg-[#163828] hover:bg-[#0F281C] text-[#F7F3EA] text-[13px] font-medium cursor-pointer whitespace-nowrap"
          >
            Request online RP meet
          </button>
          <p className="font-mono text-[12px] text-[#4C5C53] tabular-nums">
            {doneMilestones}/{totalMilestones} milestones · {doneChecks}/{totalChecks} rubric checks
            {progress.lastSavedAt ? ` · Saved ${progress.lastSavedAt}` : ''}
          </p>
        </div>
      </section>

      {/* 1. Interactive Ethical Dilemma Refiner */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
              Tool 01 · Criterion A Diagnostic
            </p>
            <h2 className="font-display text-[32px] font-medium text-[#18221D]">
              Ethical Dilemma Refiner
            </h2>
          </div>
          <p className="text-[13px] text-[#4C5C53] max-w-md">
            Select your Career-related Study to inspect why a typical descriptive
            topic loses marks and how an examiner-ready ethical question reads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CRS_TRACKS.map((track) => {
            const active = progress.selectedTrack === track;
            return (
              <button
                key={track}
                type="button"
                onClick={() => handleTrackChange(track)}
                className={`px-3.5 py-2 text-[12px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#163828] border-[#163828] text-[#F7F3EA]'
                    : 'bg-[#FCFBF7] border-[#CFC7B6] text-[#2F3E36] hover:border-[#163828]'
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#CFC7B6] bg-[#FCFBF7]">
          <div className="p-8 space-y-4 border-b md:border-b-0 md:border-r border-[#CFC7B6]">
            <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#7D2B1D]">
              × Weak descriptive topic
            </p>
            <p className="font-display text-[25px] leading-snug text-[#3A4A42]">
              “{currentDilemma.weakTopic}”
            </p>
            <p className="text-[14px] leading-relaxed text-[#4C5C53] pt-2 border-t border-[#E2DCCF]">
              <span className="font-medium text-[#18221D]">Why it falls short:</span>{' '}
              {currentDilemma.whyWeak}
            </p>
          </div>

          <div className="p-8 space-y-4 bg-[#E3EAE3]">
            <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#163828]">
              ✓ Defensible ethical dilemma
            </p>
            <p className="font-display text-[25px] leading-snug text-[#163828]">
              “{currentDilemma.strongQuestion}”
            </p>
            <div className="space-y-2 text-[13px] leading-relaxed text-[#3A4A42] pt-2 border-t border-[#CFC7B6]">
              <p>
                <span className="font-medium text-[#18221D]">Competing values:</span>{' '}
                {currentDilemma.ethicalTension}
              </p>
              <p className="font-mono text-[11px] text-[#4C5C53]">
                {currentDilemma.primaryLens}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two-Zone Milestone & RPPF Workspace */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4 border-t border-[#CFC7B6]">
        {/* Left Zone: Stages & Milestone Ledger */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-1.5">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
              Tool 02 · Five-Stage Progression
            </p>
            <h2 className="font-display text-[32px] font-medium text-[#18221D]">
              50-hour Reflective Project Ledger
            </h2>
          </div>

          {/* Stage Tabs */}
          <div className="flex flex-wrap border border-[#CFC7B6] bg-[#FCFBF7]">
            {RP_STAGES.map((stage) => {
              const active = stage.id === activeStageId;
              const stageDone = stage.milestones.filter((m) =>
                progress.completedMilestones.includes(m.id),
              ).length;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`flex-1 min-w-[110px] px-3 py-3 text-left border-r border-b lg:border-b-0 border-[#CFC7B6] last:border-r-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#163828] text-[#F7F3EA]'
                      : 'text-[#2F3E36] hover:bg-[#E3EAE3]'
                  }`}
                >
                  <span className="block font-mono text-[11px] tabular-nums opacity-80">
                    {stage.index} · {stageDone}/{stage.milestones.length}
                  </span>
                  <span className="block text-[12px] font-medium mt-0.5 truncate">
                    {stage.title.split(' ')[0]} {stage.title.split(' ')[1]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Checklist */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#CFC7B6]">
              <h3 className="font-display text-[28px] font-medium text-[#18221D]">
                {activeStage.index}. {activeStage.title}
              </h3>
              <span className="font-mono text-[12px] text-[#836E42] tabular-nums">
                {activeStage.hoursTarget}
              </span>
            </div>
            <p className="text-[15px] leading-relaxed text-[#3A4A42]">
              {activeStage.summary}
            </p>

            <div className="divide-y divide-[#CFC7B6] border-t border-b border-[#CFC7B6]">
              {activeStage.milestones.map((m) => {
                const checked = progress.completedMilestones.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => toggleMilestone(m.id)}
                    aria-pressed={checked}
                    className="w-full py-5 flex items-start gap-4 text-left hover:bg-[#E3EAE3]/60 transition-colors px-2 cursor-pointer"
                  >
                    <span
                      className={`mt-1 w-5 h-5 border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#163828] border-[#163828] text-[#F7F3EA]'
                          : 'border-[#8D8576] bg-[#FCFBF7]'
                      }`}
                    >
                      {checked ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : null}
                    </span>
                    <span className="space-y-1">
                      <span
                        className={`block text-[15px] font-medium ${
                          checked ? 'line-through text-[#5A6860]' : 'text-[#18221D]'
                        }`}
                      >
                        {m.label}
                      </span>
                      <span className="block text-[13px] leading-relaxed text-[#4C5C53]">
                        {m.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Criteria A–E Self-Review */}
          <div className="pt-8 space-y-6">
            <div className="space-y-1">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
                Official IBO Assessment Rubric (36 Marks Total)
              </p>
              <h3 className="font-display text-[28px] font-medium text-[#18221D]">
                Criteria A–E self-review checklist
              </h3>
            </div>

            <div className="divide-y divide-[#CFC7B6] border-t border-b border-[#CFC7B6]">
              {RP_CRITERIA.map((crit) => {
                const count = crit.checks.filter((c) =>
                  progress.checkedCriteria.includes(c.id),
                ).length;
                return (
                  <div key={crit.id} className="py-5 space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-display text-[22px] font-medium text-[#18221D]">
                        Criterion {crit.code}: {crit.title}
                      </h4>
                      <span className="font-mono text-[12px] text-[#4C5C53] tabular-nums shrink-0">
                        {crit.maxMarks} marks · {count}/{crit.checks.length} checked
                      </span>
                    </div>
                    <div className="space-y-2 pl-1">
                      {crit.checks.map((check) => {
                        const isDone = progress.checkedCriteria.includes(check.id);
                        return (
                          <label
                            key={check.id}
                            className="flex items-start gap-3 text-[14px] text-[#3A4A42] cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={isDone}
                              onChange={() => toggleCriterionCheck(check.id)}
                              className="mt-1 accent-[#163828] w-4 h-4 shrink-0 cursor-pointer"
                            />
                            <span className={isDone ? 'text-[#163828] font-medium' : ''}>
                              {check.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Zone: Format, Word Count & RPPF Reflection Desk */}
        <aside className="lg:col-span-5 space-y-8">
          {/* Format & Word Count */}
          <div className="border border-[#CFC7B6] bg-[#FCFBF7] p-7 space-y-6">
            <div className="space-y-1.5">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
                Submission Format
              </p>
              <h3 className="font-display text-[24px] font-medium text-[#18221D]">
                Word-count target
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => handleFormatChange('written_3000')}
                className={`p-3.5 border text-left transition-colors cursor-pointer ${
                  progress.format === 'written_3000'
                    ? 'bg-[#163828] border-[#163828] text-[#F7F3EA]'
                    : 'bg-[#F7F3EA] border-[#CFC7B6] text-[#18221D] hover:border-[#163828]'
                }`}
              >
                <span className="block text-[14px] font-medium">Written Essay Pathway</span>
                <span className="block font-mono text-[11px] opacity-85 mt-0.5 tabular-nums">
                  Up to 3,000 words maximum
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleFormatChange('alternative_format')}
                className={`p-3.5 border text-left transition-colors cursor-pointer ${
                  progress.format === 'alternative_format'
                    ? 'bg-[#163828] border-[#163828] text-[#F7F3EA]'
                    : 'bg-[#F7F3EA] border-[#CFC7B6] text-[#18221D] hover:border-[#163828]'
                }`}
              >
                <span className="block text-[14px] font-medium">
                  Alternative Format + Shorter Essay
                </span>
                <span className="block font-mono text-[11px] opacity-85 mt-0.5 tabular-nums">
                  1,500–2,000 words + creative artefact
                </span>
              </button>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E2DCCF]">
              <div className="flex items-baseline justify-between text-[13px]">
                <span className="text-[#4C5C53]">Current draft progress</span>
                <span className="font-mono font-medium text-[#18221D] tabular-nums">
                  {progress.wordCount.toLocaleString()} / {targetWords.toLocaleString()} words ({wordRatio}%)
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#E2DCCF] overflow-hidden">
                <div
                  className="h-full bg-[#163828] transition-all duration-200"
                  style={{ width: `${wordRatio}%` }}
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="number"
                  min={0}
                  max={6000}
                  value={wordCountInput}
                  onChange={(e) => setWordCountInput(e.target.value)}
                  aria-label="Current draft word count"
                  className="flex-1 px-3 py-2 bg-[#F7F3EA] border border-[#CFC7B6] font-mono text-[13px] tabular-nums text-[#18221D]"
                />
                <button
                  type="button"
                  onClick={handleSaveWordCount}
                  className="px-4 py-2 border border-[#163828] text-[#163828] hover:bg-[#163828] hover:text-[#F7F3EA] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  Update
                </button>
              </div>
            </div>
          </div>

          {/* RPPF Reflection Desk */}
          <div className="border border-[#163828]/25 bg-[#E3EAE3] p-7 space-y-5">
            <div className="space-y-1">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#836E42]">
                Criterion E · Mandatory Form
              </p>
              <h3 className="font-display text-[26px] font-medium text-[#18221D]">
                RPPF Reflection Notes
              </h3>
            </div>

            <div className="flex border border-[#CFC7B6] bg-[#FCFBF7]">
              {RPPF_CHECKPOINTS.map((cp) => {
                const active = activeRppf === cp.id;
                return (
                  <button
                    key={cp.id}
                    type="button"
                    onClick={() => setActiveRppf(cp.id)}
                    className={`flex-1 py-2 text-[12px] font-mono font-medium cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#163828] text-[#F7F3EA]'
                        : 'text-[#3A4A42] hover:bg-[#E3EAE3]'
                    }`}
                  >
                    {cp.code}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <p className="text-[14px] font-semibold text-[#18221D]">
                {currentCheckpoint.title}
              </p>
              <p className="font-mono text-[11px] text-[#4C5C53]">
                {currentCheckpoint.timing}
              </p>
              <p className="text-[13px] leading-relaxed text-[#3A4A42] pt-1">
                {currentCheckpoint.prompt}
              </p>
            </div>

            <textarea
              value={draftNotes[activeRppf]}
              onChange={(e) =>
                setDraftNotes((prev) => ({ ...prev, [activeRppf]: e.target.value }))
              }
              rows={6}
              maxLength={2000}
              placeholder="Write your own authentic preparation notes ahead of your supervisor meeting..."
              className="w-full p-3.5 bg-[#FCFBF7] border border-[#CFC7B6] text-[14px] leading-relaxed text-[#18221D] placeholder:text-[#76847C] resize-y"
            />

            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-[#4C5C53] tabular-nums">
                {draftNotes[activeRppf].length} / 2000 chars
              </span>
              <button
                type="button"
                onClick={handleSaveNotes}
                className="px-5 py-2.5 bg-[#163828] hover:bg-[#0F281C] text-[#F7F3EA] text-[13px] font-medium cursor-pointer"
              >
                Save notes
              </button>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
