import type { ViewId } from '../types';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
  onEnquire: () => void;
  savedCount: number;
}

export function Footer({ onNavigate, onEnquire, savedCount }: FooterProps) {
  return (
    <footer className="bg-[#112B1F] text-[#F7F3EA] border-t border-[#0B1D14]">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F7F3EA]/15">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="font-display text-[30px] font-semibold tracking-[-0.015em] text-[#F7F3EA] hover:text-[#DFD4BC] transition-colors cursor-pointer"
            >
              Matrix Education
            </button>
            <p className="text-[14px] leading-relaxed text-[#C9D6CD] max-w-sm">
              Independent IBCP advisory based in India, supporting families across
              India and the Gulf &amp; Dubai through one-on-one online meets and
              focused webinars. All guidance adheres strictly to IB
              academic-integrity standards.
            </p>
            <p className="font-mono text-[12px] text-[#D7C49E] pt-1">
              Based in India · Serving India, Gulf &amp; Dubai · Online delivery
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[12px] font-medium text-[#D7C49E] tracking-[0.04em]">
              Practice
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#DCE5DE]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('meets')}
                  className="hover:text-[#F7F3EA] underline-offset-4 hover:underline cursor-pointer"
                >
                  Online Meets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('programmes')}
                  className="hover:text-[#F7F3EA] underline-offset-4 hover:underline cursor-pointer"
                >
                  Engagement Scopes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('reflective')}
                  className="hover:text-[#F7F3EA] underline-offset-4 hover:underline cursor-pointer"
                >
                  Reflective Project Desk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('webinars')}
                  className="hover:text-[#F7F3EA] underline-offset-4 hover:underline cursor-pointer"
                >
                  Online Webinars
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-[12px] font-medium text-[#D7C49E] tracking-[0.04em]">
              My Desk &amp; Enquiries
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#DCE5DE]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('desk')}
                  className="hover:text-[#F7F3EA] underline-offset-4 hover:underline cursor-pointer tabular-nums"
                >
                  My Desk: Saved Notes &amp; Requests{savedCount > 0 ? ` (${savedCount})` : ''}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onEnquire}
                  className="hover:text-[#F7F3EA] underline-offset-4 hover:underline cursor-pointer"
                >
                  Request an introductory call
                </button>
              </li>
            </ul>
            <p className="text-[13px] leading-relaxed text-[#B6C5BA] pt-3">
              Matrix Education is an independent advisory and is not affiliated
              with or endorsed by the International Baccalaureate Organization
              (IBO), Pearson BTEC, or SCAD.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#B6C5BA]">
          <p>© {new Date().getFullYear()} Matrix Education. All rights reserved.</p>
          <p>Saved requests and Reflective Project notes are stored locally in this browser.</p>
        </div>
      </div>
    </footer>
  );
}
