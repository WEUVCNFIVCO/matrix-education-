import { useEffect, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { CLIENT_REGIONS } from '../data/catalog';
import type { ClientRegion, EnquiryRecord } from '../types';

interface EnquiryFormProps {
  prefillProgramme?: string;
  onSubmitEnquiry: (record: EnquiryRecord) => void;
  id?: string;
}

const YEAR_OPTIONS = [
  'Pre-CP Transition (Year 11 / Grade 10)',
  'CP Year 1 (Year 12 / Grade 11)',
  'CP Year 2 (Year 13 / Grade 12)',
];

const CRS_OPTIONS = [
  'Pearson BTEC Business',
  'Pearson BTEC Engineering',
  'SCAD Art & Design',
  'Health & Social Care',
  'Sustainability & SUMAS',
  'Other / Still selecting pathway',
];

const PROGRAMME_OPTIONS = [
  'Reflective Project Supervision',
  'Ongoing IBCP Mentorship',
  'Two-Year CP Programme Counsel',
  'General Guidance / Unsure',
];

export function EnquiryForm({ prefillProgramme, onSubmitEnquiry, id }: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [studentYear, setStudentYear] = useState(YEAR_OPTIONS[1]);
  const [crsProvider, setCrsProvider] = useState(CRS_OPTIONS[0]);
  const [region, setRegion] = useState<ClientRegion>('India');
  const [programmeInterest, setProgrammeInterest] = useState(
    prefillProgramme || PROGRAMME_OPTIONS[1],
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<EnquiryRecord | null>(null);

  useEffect(() => {
    if (prefillProgramme) {
      setProgrammeInterest(prefillProgramme);
    }
  }, [prefillProgramme]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter a parent, guardian, or candidate name.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please enter a valid email address for our reply.');
      return;
    }

    if (trimmedMessage.length < 15) {
      setError('Please share a brief note on your pathway or main priority (at least 15 characters).');
      return;
    }

    const record: EnquiryRecord = {
      id: `enq-${Date.now()}`,
      fullName: trimmedName,
      email: trimmedEmail,
      studentYear,
      crsProvider,
      region,
      programmeInterest,
      message: trimmedMessage,
      submittedAt: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    onSubmitEnquiry(record);
    setReceipt(record);
    setFullName('');
    setEmail('');
    setMessage('');
  };

  if (receipt) {
    return (
      <div
        id={id}
        className="border border-[#CFC7B6] bg-[#FCFBF7] p-8 md:p-10 space-y-5"
      >
        <div className="flex items-start gap-3">
          <Check className="w-5 h-5 text-[#163828] mt-1 shrink-0" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="font-display text-[28px] leading-tight text-[#163828]">
              Enquiry recorded in confidence
            </h3>
            <p className="text-[15px] leading-relaxed text-[#3A4A42]">
              Thank you, {receipt.fullName}. Your brief regarding{' '}
              <span className="font-medium text-[#18221D]">{receipt.programmeInterest}</span>{' '}
              ({receipt.crsProvider} · {receipt.region}) has been saved to My Desk
              ahead of an introductory online call.
            </p>
            <p className="font-mono text-[12px] text-[#4C5C53] tabular-nums pt-1">
              Reference: {receipt.id.slice(-6).toUpperCase()} · {receipt.submittedAt}
            </p>
          </div>
        </div>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="text-[13px] font-medium text-[#163828] underline underline-offset-4 hover:text-[#0F281C] cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#CFC7B6] bg-[#FCFBF7] p-8 md:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="text-[13px] font-medium text-[#18221D]">
            Parent or candidate name
          </span>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            maxLength={100}
            placeholder="Full name"
            className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D] placeholder:text-[#76847C] focus:border-[#163828]"
            required
          />
        </label>

        <label className="block space-y-2">
          <span className="text-[13px] font-medium text-[#18221D]">
            Email address
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={120}
            placeholder="name@domain.com"
            className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D] placeholder:text-[#76847C] focus:border-[#163828]"
            required
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="text-[13px] font-medium text-[#18221D]">
            Current programme year
          </span>
          <select
            value={studentYear}
            onChange={(e) => setStudentYear(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D] focus:border-[#163828]"
          >
            {YEAR_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-[13px] font-medium text-[#18221D]">
            Career-related Study provider
          </span>
          <select
            value={crsProvider}
            onChange={(e) => setCrsProvider(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D] focus:border-[#163828]"
          >
            {CRS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="text-[13px] font-medium text-[#18221D]">
            Region
          </span>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as ClientRegion)}
            className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D] focus:border-[#163828]"
          >
            {CLIENT_REGIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-[13px] font-medium text-[#18221D]">
            Area of interest
          </span>
          <select
            value={programmeInterest}
            onChange={(e) => setProgrammeInterest(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D] focus:border-[#163828]"
          >
            {PROGRAMME_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-[13px] font-medium text-[#18221D]">
          Main priorities, deadlines, or questions
        </span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={1000}
          rows={4}
          placeholder="Outline upcoming coursework submissions, DP subject pairings, Reflective Project progress, or target university regions."
          className="w-full px-3.5 py-2.5 bg-[#F7F3EA] border border-[#CFC7B6] text-[14px] text-[#18221D] placeholder:text-[#76847C] focus:border-[#163828] resize-y"
          required
        />
      </label>

      {error ? (
        <p role="alert" className="text-[13px] text-[#7D2B1D] font-medium">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-[12px] text-[#4C5C53]">
          Fees and engagement terms are discussed on the initial online call.
        </p>
        <button
          type="submit"
          className="px-6 py-3 bg-[#163828] hover:bg-[#0F281C] text-[#F7F3EA] text-[14px] font-medium tracking-[0.015em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Request initial call
        </button>
      </div>
    </form>
  );
}
