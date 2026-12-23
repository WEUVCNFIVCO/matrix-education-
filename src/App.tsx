import { useCallback, useEffect, useState } from 'react';
import { DeskView } from './components/DeskView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OnlineMeetsView } from './components/OnlineMeetsView';
import { OverviewView } from './components/OverviewView';
import { ProgrammesView } from './components/ProgrammesView';
import { ReflectiveProjectView } from './components/ReflectiveProjectView';
import { WebinarsView } from './components/WebinarsView';
import { useLocalStore } from './hooks/useLocalStore';
import type {
  AdvisoryFocus,
  EnquiryRecord,
  OnlineMeetRecord,
  RpProgressState,
  ViewId,
} from './types';

const DEFAULT_RP_PROGRESS: RpProgressState = {
  selectedTrack: 'Pearson BTEC Business',
  format: 'written_3000',
  wordCount: 450,
  completedMilestones: ['m1-1'],
  checkedCriteria: ['a1'],
  rppfNotes: {
    initial: '',
    interim: '',
    final: '',
  },
  lastSavedAt: null,
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('overview');
  const [initialMeetFocus, setInitialMeetFocus] = useState<AdvisoryFocus | null>(null);
  const [prefillProgramme, setPrefillProgramme] = useState<string | undefined>(undefined);
  const [toast, setToast] = useState<string | null>(null);

  const [meets, setMeets] = useLocalStore<OnlineMeetRecord[]>('matrix_meets_v2', []);
  const [registeredWebinars, setRegisteredWebinars] = useLocalStore<string[]>(
    'matrix_webinars_v2',
    [],
  );
  const [rpProgress, setRpProgress] = useLocalStore<RpProgressState>(
    'matrix_rp_progress_v1',
    DEFAULT_RP_PROGRESS,
  );
  const [enquiries, setEnquiries] = useLocalStore<EnquiryRecord[]>('matrix_enquiries_v1', []);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((view: ViewId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToEnquiryForm = useCallback((programmeTitle?: string) => {
    if (programmeTitle) {
      setPrefillProgramme(programmeTitle);
    }
    setActiveView('overview');
    window.setTimeout(() => {
      const target = document.getElementById('family-enquiry');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const handleRequestMeetFocus = useCallback((focus: AdvisoryFocus) => {
    setInitialMeetFocus(focus);
    setActiveView('meets');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddMeet = useCallback(
    (record: OnlineMeetRecord) => {
      setMeets((prev) => [record, ...prev]);
      notify(`Online meet request saved (${record.focus}).`);
    },
    [setMeets, notify],
  );

  const handleCancelMeet = useCallback(
    (id: string) => {
      setMeets((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: 'cancelled' } : item)),
      );
      notify('Online meet request removed.');
    },
    [setMeets, notify],
  );

  const handleUpdateMeetNote = useCallback(
    (id: string, note: string) => {
      setMeets((prev) =>
        prev.map((item) => (item.id === id ? { ...item, goalNote: note } : item)),
      );
      notify('Online meet agenda updated.');
    },
    [setMeets, notify],
  );

  const handleToggleWebinar = useCallback(
    (webinarId: string) => {
      setRegisteredWebinars((prev) => {
        if (prev.includes(webinarId)) {
          notify('Webinar RSVP cancelled.');
          return prev.filter((id) => id !== webinarId);
        }
        notify('Webinar interest saved to My Desk.');
        return [...prev, webinarId];
      });
    },
    [setRegisteredWebinars, notify],
  );

  const handleSubmitEnquiry = useCallback(
    (record: EnquiryRecord) => {
      setEnquiries((prev) => [record, ...prev]);
      notify('Family enquiry recorded in confidence.');
    },
    [setEnquiries, notify],
  );

  const savedCount =
    meets.filter((m) => m.status === 'requested').length +
    registeredWebinars.length +
    enquiries.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#18221D]">
      <Header
        activeView={activeView}
        onNavigate={navigate}
        onEnquire={() => scrollToEnquiryForm()}
      />

      <div className="flex-1">
        {activeView === 'overview' ? (
          <OverviewView
            onNavigate={navigate}
            onRequestMeetFocus={handleRequestMeetFocus}
            onSelectProgrammeEnquiry={(title) => scrollToEnquiryForm(title)}
            onSubmitEnquiry={handleSubmitEnquiry}
            prefillProgramme={prefillProgramme}
          />
        ) : null}

        {activeView === 'meets' ? (
          <OnlineMeetsView
            initialFocus={initialMeetFocus}
            onClearInitialFocus={() => setInitialMeetFocus(null)}
            meets={meets}
            onAddMeet={handleAddMeet}
            onNavigate={navigate}
          />
        ) : null}

        {activeView === 'programmes' ? (
          <ProgrammesView
            onSelectProgrammeEnquiry={(title) => scrollToEnquiryForm(title)}
          />
        ) : null}

        {activeView === 'reflective' ? (
          <ReflectiveProjectView
            progress={rpProgress}
            onUpdateProgress={setRpProgress}
            onBookRpTutor={() => handleRequestMeetFocus('Reflective Project Supervision')}
            onNotify={notify}
          />
        ) : null}

        {activeView === 'webinars' ? (
          <WebinarsView
            registeredWebinarIds={registeredWebinars}
            onToggleWebinar={handleToggleWebinar}
            onNavigate={navigate}
          />
        ) : null}

        {activeView === 'desk' ? (
          <DeskView
            meets={meets}
            onCancelMeet={handleCancelMeet}
            onUpdateMeetNote={handleUpdateMeetNote}
            registeredWebinarIds={registeredWebinars}
            onCancelWebinar={handleToggleWebinar}
            rpProgress={rpProgress}
            enquiries={enquiries}
            onNavigate={navigate}
          />
        ) : null}
      </div>

      <Footer
        onNavigate={navigate}
        onEnquire={() => scrollToEnquiryForm()}
        savedCount={savedCount}
      />

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#163828] text-[#F7F3EA] border border-[#0F281C] px-5 py-3.5 text-[13px] leading-snug"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
