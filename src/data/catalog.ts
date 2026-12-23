import type {
  AdvisoryFocus,
  ClientRegion,
  CrsTrack,
  DayWindow,
  DilemmaExample,
  PacingItem,
  PracticePillar,
  ProgrammeTier,
  RpCriterion,
  RpStage,
  RppfCheckpoint,
  WebinarRecord,
  WhoWeAdviseItem,
} from '../types';

export const EDITORIAL_IMAGES = {
  archColonnade: '/src/assets/images/arch_hero_colonnade_1797927548656.jpg',
  linenBrass: '/src/assets/images/material_linen_brass_1797927547783.jpg',
  greenCourtyard: '/src/assets/images/arch_green_courtyard_1797927547648.jpg',
  marblePine: '/src/assets/images/material_marble_pine_1797927547771.jpg',
  glassShadow: '/src/assets/images/arch_glass_shadow_1797927549100.jpg',
};

export const CRS_TRACKS: CrsTrack[] = [
  'Pearson BTEC Business',
  'Pearson BTEC Engineering',
  'SCAD Art & Design',
  'Health & Social Care',
  'Sustainability & SUMAS',
];

export const CLIENT_REGIONS: ClientRegion[] = [
  'India',
  'Gulf & Dubai',
  'International',
];

export const ADVISORY_FOCUSES: AdvisoryFocus[] = [
  'Initial Family Consultation',
  'Reflective Project Supervision',
  'CRS & DP Coursework Pacing',
  'University Recognition & Framing',
];

export const DAY_WINDOWS: DayWindow[] = [
  'Weekday Afternoon',
  'Weekday Evening',
  'Weekend Morning',
  'Weekend Afternoon',
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    index: '01',
    title: 'Reflective Project Oversight',
    focus: 'Reflective Project Supervision',
    summary:
      'One-on-one online guidance focused on isolating a defensible ethical dilemma tied directly to the candidate’s Career-related Study, structuring source evaluation, and preparing authentically for all three mandatory RPPF reflections.',
    scopeNote: 'Written essay & alternative format · Criteria A–E',
  },
  {
    index: '02',
    title: 'CRS & DP Coursework Pacing',
    focus: 'CRS & DP Coursework Pacing',
    summary:
      'Quiet term-by-term calendar oversight aligning Pearson BTEC continuous assessment windows, SCAD studio workloads, and selected DP HL/SL assessments so coursework does not collide with mock examinations.',
    scopeNote: 'Year 1 & Year 2 planning · First-submission focus',
  },
  {
    index: '03',
    title: 'University Recognition & Framing',
    focus: 'University Recognition & Framing',
    summary:
      'Clear advisory guidance helping families present hybrid IBCP transcripts accurately to UK, US, European, Indian, and Gulf institutions, addressing credit equivalency and admissions clarity well ahead of application deadlines.',
    scopeNote: 'UCAS, US & regional progression planning',
  },
];

export const WHO_WE_ADVISE: WhoWeAdviseItem[] = [
  {
    index: '01',
    title: 'Families in India',
    regionLabel: 'Primary Focus · India',
    description:
      'Discerning families with candidates enrolled at IB World Schools across India seeking dedicated, high-trust guidance beyond standard school supervision and group coaching.',
    focus: 'IBCP pathway clarity · 1:1 online counsel · global & domestic progression',
  },
  {
    index: '02',
    title: 'Families in the Gulf & Dubai',
    regionLabel: 'Primary Focus · Gulf & Dubai',
    description:
      'Internationally mobile families navigating Pearson BTEC, SCAD, and sustainability pathways alongside DP subjects, ministry equivalency expectations, and cross-border university choices.',
    focus: 'Coursework pacing · equivalency questions · Reflective Project oversight',
  },
  {
    index: '03',
    title: 'Select International Enquiries',
    regionLabel: 'Secondary · International',
    description:
      'Candidates outside India and the Gulf are welcomed where our online one-on-one advisory schedule and specialist IBCP remit fit the family’s needs.',
    focus: 'One-on-one online meets · focused Reflective Project support',
  },
];

export const PROGRAMME_TIERS: ProgrammeTier[] = [
  {
    id: 'rp-supervision',
    index: '01',
    title: 'Reflective Project Supervision',
    cadence: 'Structured one-on-one online meets across the 50-hour arc',
    feeNote: 'Fee terms shared following an introductory call',
    summary:
      'Dedicated external counsel for the only externally moderated IBCP core component. Built for candidates who need focused challenge on ethical-dilemma selection, source bias, and Criterion A–E structure.',
    bestFor: 'CP Year 1 Spring through CP Year 2 Submission',
    includes: [
      'Ethical dilemma scoping and research-question refinement tied to your CRS',
      'Structured review of source diversity, bias checks, and bibliography consistency',
      'Preparation ahead of all three mandatory RPPF supervisor reflection meetings',
      'Diagnostic commentary on student-written drafts (never ghostwriting)',
      'Plain-language progress notes shared with parents at key checkpoints',
    ],
    ctaLabel: 'Enquire about scope',
  },
  {
    id: 'ongoing-mentorship',
    index: '02',
    title: 'Ongoing IBCP Mentorship',
    cadence: 'Regular one-on-one online counsel · Termly engagement',
    feeNote: 'Scope and fees agreed directly after reviewing pathway load',
    summary:
      'Continuous oversight across the real weekly tension between vocational coursework windows, DP subject demands, Personal and Professional Skills habits, and Reflective Project progress.',
    bestFor: 'Balancing Pearson BTEC, SCAD, or SUMAS with DP subjects',
    includes: [
      'Unified Year 1 / Year 2 calendar tracking BTEC or studio submission windows',
      'Study and revision pacing around DP Higher and Standard Level courses',
      'Reflective Project supervision and RPPF preparation woven into each term',
      'Access to Matrix Education parent and candidate online webinars',
      'Concise written parent briefing covering risks, status, and next priorities',
    ],
    ctaLabel: 'Request consultation',
  },
  {
    id: 'two-year-counsel',
    index: '03',
    title: 'Two-Year CP Programme Counsel',
    cadence: 'End-to-end online advisory across both IBCP years',
    feeNote: 'Bespoke engagement discussed directly with the family',
    summary:
      'Full-arc guidance from pathway confirmation and subject selection through final submission and university framing. Deliberately lean and consistent for families who value direct oversight.',
    bestFor: 'Families seeking single-point oversight from Year 1 through applications',
    includes: [
      'Continuous one-on-one mentorship across both CP Year 1 and Year 2',
      'Full Reflective Project supervision and academic-integrity guidance',
      'University recognition strategy and hybrid transcript framing notes',
      'Priority access to online briefings and family planning reviews',
      'Direct parent check-ins aligned around school reporting cycles',
    ],
    ctaLabel: 'Discuss bespoke mandate',
  },
];

export const INTEGRITY_COVENANT = {
  willDo: [
    'Challenge weak research questions until a genuine ethical dilemma emerges',
    'Explain IBCP rubrics, Pearson BTEC unit criteria, and moderation standards plainly',
    'Map coursework timelines early so candidates meet first-submission windows',
    'Provide verbal and diagnostic feedback on drafts candidates write themselves',
    'Rehearse reflective discussion questions before RPPF meetings and interviews',
  ],
  willNotDo: [
    'Write, rewrite, paraphrase, or polish any sentence submitted for assessment',
    'Generate essays, citations, artwork, or reflection logs on a student’s behalf',
    'Contact school teachers or examiners to lobby marks or bypass verification',
    'Promise guaranteed Distinction grades, exam scores, or university offers',
  ],
};

export const PACING_MAP: Record<'year1' | 'year2', PacingItem[]> = {
  year1: [
    {
      term: 'Term 1 · Sep – Dec',
      crsDeadline: 'Opening BTEC unit briefs or SCAD foundation studio deliverables begin.',
      dpPressure: 'Transition into 2–3 DP HL/SL courses; baseline essays and problem sets.',
      rpMilestone: 'No formal draft yet. Observe real workplace ethical tensions in the CRS.',
      mentorFocus: 'Build one shared master calendar combining internal verification dates and DP tests.',
    },
    {
      term: 'Term 2 · Jan – Mar',
      crsDeadline: 'Early BTEC Distinction targets and narrow internal resubmission windows.',
      dpPressure: 'DP Internal Assessment previews and mid-year subject evaluations.',
      rpMilestone: 'Isolate ethical dilemma, refine question, and prepare RPPF Session 1 notes.',
      mentorFocus: 'Prevent descriptive career-report drift and lock balanced primary/secondary sources.',
    },
    {
      term: 'Term 3 · Apr – Jun',
      crsDeadline: 'Year 1 vocational portfolio lock and any scheduled external assessments.',
      dpPressure: 'End-of-Year 1 DP mock examinations across HL and SL subjects.',
      rpMilestone: 'Complete source inquiry log; confirm written essay vs. alternative format.',
      mentorFocus: 'Sequence revision blocks so CRS submissions finish ahead of DP mock week.',
    },
  ],
  year2: [
    {
      term: 'Term 1 · Sep – Dec',
      crsDeadline: 'Final-year synoptic BTEC units or upper-level SCAD studio submissions.',
      dpPressure: 'DP IA drafts, predicted grade assessments, and early university applications.',
      rpMilestone: 'RPPF Session 2 (Interim); full working draft ready for diagnostic review.',
      mentorFocus: 'Audit draft against Criteria A–E while framing hybrid CP grades clearly for admissions.',
    },
    {
      term: 'Term 2 · Jan – Mar',
      crsDeadline: 'Final internal verification and external CRS moderation deadlines.',
      dpPressure: 'Final mock examinations and DP oral assessments.',
      rpMilestone: 'Final Reflective Project submission and RPPF Session 3 reflection.',
      mentorFocus: 'Check referencing consistency, word-count compliance, and interview readiness.',
    },
    {
      term: 'Term 3 · Apr – Jun',
      crsDeadline: 'All CRS grades internally finalised; archive portfolios for credit review.',
      dpPressure: 'Final May IB Diploma subject examinations.',
      rpMilestone: 'External IB moderation.',
      mentorFocus: 'Maintain calm exam preparation and final transition readiness for university offers.',
    },
  ],
};

export const DILEMMA_EXAMPLES: DilemmaExample[] = [
  {
    track: 'Pearson BTEC Business',
    weakTopic: 'How fast-fashion brands use TikTok marketing to grow youth sales',
    whyWeak:
      'Purely descriptive business report. It analyses marketing tactics without naming a contested ethical tension or requiring moral evaluation.',
    strongQuestion:
      'To what extent is algorithmically targeted fast-fashion marketing to minors ethically justifiable given documented overconsumption and labour impacts?',
    ethicalTension:
      'Commercial duty to shareholders and youth consumer autonomy vs. environmental harm and exploitative supply chains.',
    primaryLens: 'Applied Ethics · Stakeholder Theory · Advertising Regulation',
  },
  {
    track: 'Pearson BTEC Engineering',
    weakTopic: 'The mechanical advantages of autonomous braking systems in modern electric vehicles',
    whyWeak:
      'Reads like a textbook engineering explainer. Fails Criterion A and B because there is no genuine value conflict or cultural context.',
    strongQuestion:
      'Should autonomous vehicle manufacturers prioritise passenger protection over pedestrian safety when algorithmic collision decisions become unavoidable?',
    ethicalTension:
      'Contractual duty to vehicle buyers vs. impartial public safety standards across diverse urban road cultures.',
    primaryLens: 'Engineering Ethics · Liability Law · Risk Allocation',
  },
  {
    track: 'SCAD Art & Design',
    weakTopic: 'Using generative image tools to speed up concept art workflows in gaming studios',
    whyWeak:
      'Practical workflow comparison without evaluating consent, economic displacement, or intellectual-property ethics of creative labour.',
    strongQuestion:
      'To what extent does training commercial concept-art models on unconsented archival portfolios compromise the ethical integrity of studio design practice?',
    ethicalTension:
      'Creative efficiency and lower studio entry barriers vs. creator attribution, livelihoods, and informed consent.',
    primaryLens: 'Copyright Ethics · Creative Labour · Studio Authorship',
  },
  {
    track: 'Health & Social Care',
    weakTopic: 'How wearable health monitors help elderly patients track daily activity',
    whyWeak:
      'Evaluates product effectiveness rather than interrogating autonomy, surveillance, or unequal access to care.',
    strongQuestion:
      'Does continuous remote biometric monitoring of older adults living with dementia uphold patient dignity or constitute an unjustified intrusion on privacy?',
    ethicalTension:
      'Beneficence and physical safety for vulnerable patients vs. bodily autonomy, consent capacity, and data sovereignty.',
    primaryLens: 'Bioethics · Care Autonomy · Data Rights',
  },
  {
    track: 'Sustainability & SUMAS',
    weakTopic: 'Strategies luxury hotels use to reduce single-use plastic waste',
    whyWeak:
      'Lists operational initiatives without confronting greenwashing, local community displacement, or uneven economic burdens.',
    strongQuestion:
      'To what extent are voluntary carbon-offset schemes in luxury eco-tourism ethically defensible when host communities absorb the local resource strain?',
    ethicalTension:
      'Transition financing and guest awareness vs. corporate greenwashing and disproportionate local water and land impacts.',
    primaryLens: 'Environmental Justice · Local vs. Global Context · ESG Verification',
  },
];

export const RP_STAGES: RpStage[] = [
  {
    id: 'stage-1',
    index: '01',
    title: 'Dilemma & Research Question',
    hoursTarget: 'Hours 1–8',
    summary:
      'Narrow a broad vocational topic into a sharply bounded, arguable ethical dilemma directly rooted in your Career-related Study.',
    milestones: [
      {
        id: 'm1-1',
        label: 'Test ethical tension against your CRS unit content',
        detail: 'Confirm two legitimate competing values exist, rather than a simple right-versus-wrong question.',
      },
      {
        id: 'm1-2',
        label: 'Draft final focused research question',
        detail: 'Check that wording invites evaluation ("To what extent...", "Should...") rather than description.',
      },
      {
        id: 'm1-3',
        label: 'Complete RPPF Session 1 (Initial Reflection)',
        detail: 'Document why you chose the issue, early risks, and initial research plan before heavy drafting.',
      },
    ],
  },
  {
    id: 'stage-2',
    index: '02',
    title: 'Source Inquiry & Method',
    hoursTarget: 'Hours 9–20',
    summary:
      'Gather diverse, credible primary and secondary sources and evaluate reliability, stakeholder interest, and confirmation bias.',
    milestones: [
      {
        id: 'm2-1',
        label: 'Compile balanced source matrix (min. 10–14 credible sources)',
        detail: 'Pair peer-reviewed journals, regulatory codes, and industry reports representing opposing views.',
      },
      {
        id: 'm2-2',
        label: 'Document source validity & bias checks',
        detail: 'Record funding origin, publication date, and methodological limits for your key texts.',
      },
      {
        id: 'm2-3',
        label: 'Lock submission pathway (Written vs. Alternative Format)',
        detail: 'Confirm whether 3,000-word essay or 1,500–2,000 words + creative artefact best serves the dilemma.',
      },
    ],
  },
  {
    id: 'stage-3',
    index: '03',
    title: 'Context & Cultural Perspectives',
    hoursTarget: 'Hours 21–30',
    summary:
      'Anchor the ethical dilemma inside specific local, global, and cultural perspectives rather than abstract philosophy.',
    milestones: [
      {
        id: 'm3-1',
        label: 'Map local and global community impacts',
        detail: 'Include at least two concrete geographic or regulatory contexts shaping the dilemma.',
      },
      {
        id: 'm3-2',
        label: 'Examine how cultural norms alter ethical judgement',
        detail: 'Show why stakeholders in different societies reach different defensible conclusions.',
      },
      {
        id: 'm3-3',
        label: 'Complete RPPF Session 2 (Interim Reflection)',
        detail: 'Explain how your viewpoint shifted once confronted with contradictory evidence.',
      },
    ],
  },
  {
    id: 'stage-4',
    index: '04',
    title: 'Drafting & Critical Evaluation',
    hoursTarget: 'Hours 31–42',
    summary:
      'Build a disciplined, evidence-led argument addressing counterclaims fairly before reaching a reasoned personal conclusion.',
    milestones: [
      {
        id: 'm4-1',
        label: 'Complete full working draft inside target word limit',
        detail: 'Keep prose concise, avoiding generic background padding that dilutes analytical depth.',
      },
      {
        id: 'm4-2',
        label: 'Stress-test counterarguments and logical leaps',
        detail: 'Verify every major claim is backed by attributed evidence and weighs stakeholder trade-offs.',
      },
      {
        id: 'm4-3',
        label: 'Standardise citations and bibliography',
        detail: 'Apply one consistent academic citation system across every in-text note and reference entry.',
      },
    ],
  },
  {
    id: 'stage-5',
    index: '05',
    title: 'Final Format & RPPF Sign-Off',
    hoursTarget: 'Hours 43–50',
    summary:
      'Verify presentation clarity, word-count compliance, and thoughtful final reflection before official IB upload.',
    milestones: [
      {
        id: 'm5-1',
        label: 'Audit Criterion A–E self-review checklist',
        detail: 'Confirm visual clarity, table labels, headings, and coherence across written and artefact components.',
      },
      {
        id: 'm5-2',
        label: 'Complete RPPF Session 3 (Final Reflection)',
        detail: 'Reflect honestly on research habits, intellectual setbacks, and growth across the 50-hour process.',
      },
      {
        id: 'm5-3',
        label: 'Archive source PDFs & final submission receipt',
        detail: 'Preserve draft history for school academic-integrity verification and upload confirmation.',
      },
    ],
  },
];

export const RP_CRITERIA: RpCriterion[] = [
  {
    id: 'crit-a',
    code: 'A',
    title: 'Focus and Method',
    maxMarks: 6,
    checks: [
      { id: 'a1', label: 'Ethical dilemma links explicitly to my Career-related Study' },
      { id: 'a2', label: 'Research question is sharply focused and arguable' },
      { id: 'a3', label: 'Diverse sources selected with explicit bias evaluation' },
    ],
  },
  {
    id: 'crit-b',
    code: 'B',
    title: 'Knowledge and Understanding in Context',
    maxMarks: 6,
    checks: [
      { id: 'b1', label: 'Local and/or global examples ground the issue clearly' },
      { id: 'b2', label: 'Cultural perceptions and community impacts are examined' },
      { id: 'b3', label: 'Industry terminology and concepts are applied accurately' },
    ],
  },
  {
    id: 'crit-c',
    code: 'C',
    title: 'Critical Thinking',
    maxMarks: 12,
    checks: [
      { id: 'c1', label: 'Opposing stakeholder viewpoints receive balanced weight' },
      { id: 'c2', label: 'Claims follow logically from verified evidence, not opinion' },
      { id: 'c3', label: 'Conclusion synthesises tensions rather than repeating body text' },
    ],
  },
  {
    id: 'crit-d',
    code: 'D',
    title: 'Communication',
    maxMarks: 6,
    checks: [
      { id: 'd1', label: 'Structure guides the reader clearly from issue to judgement' },
      { id: 'd2', label: 'Academic register, grammar, and visual formatting are disciplined' },
      { id: 'd3', label: 'Referencing and bibliography are complete and consistent' },
    ],
  },
  {
    id: 'crit-e',
    code: 'E',
    title: 'Engagement and Reflection',
    maxMarks: 6,
    checks: [
      { id: 'e1', label: 'RPPF entries show real decision-making, not diary summaries' },
      { id: 'e2', label: 'Documents how research evidence changed initial assumptions' },
      { id: 'e3', label: 'Articulates concrete intellectual growth across all 3 sessions' },
    ],
  },
];

export const RPPF_CHECKPOINTS: RppfCheckpoint[] = [
  {
    id: 'initial',
    code: 'RPPF 01',
    title: 'Initial Reflection Session',
    timing: 'Before sustained research begins',
    prompt:
      'What sparked this ethical dilemma inside your CRS, what initial bias do you bring to it, and what practical risks could derail your research timeline?',
  },
  {
    id: 'interim',
    code: 'RPPF 02',
    title: 'Interim Reflection Session',
    timing: 'Mid-research / Outline complete',
    prompt:
      'Which piece of evidence surprised you or challenged your working hypothesis? How have you narrowed scope or adjusted your format to stay focused?',
  },
  {
    id: 'final',
    code: 'RPPF 03',
    title: 'Final Reflection Session (Viva)',
    timing: 'Post-submission review',
    prompt:
      'Looking back over the 50-hour process, what judgment call proved hardest, and how has this inquiry shaped the way you approach decisions in your chosen field?',
  },
];

export const WEBINARS: WebinarRecord[] = [
  {
    id: 'web-1',
    index: '01',
    title: 'Structuring an Examiner-Ready Ethical Dilemma',
    audience: 'CP Year 1 & Year 2 Candidates',
    topicTag: 'Reflective Project',
    scheduleLabel: 'Online briefing · Date shared on confirmation',
    formatLabel: 'Live Webinar · 45 min + Q&A',
    summary:
      'A direct walkthrough of why descriptive career reports lose marks under Criterion A and how to isolate a genuine ethical tension inside Business, Engineering, Design, or Health pathways.',
    agenda: [
      'Common pitfalls when converting a CRS unit into a research question',
      'Live comparison of weak descriptive topics vs. defensible ethical dilemmas',
      'Preparing authentic notes ahead of RPPF Session 1',
    ],
  },
  {
    id: 'web-2',
    index: '02',
    title: 'How Universities in the UK, US & Gulf Read the IBCP',
    audience: 'Parents & Guardians · India and Gulf & Dubai',
    topicTag: 'University Recognition',
    scheduleLabel: 'Online briefing · Date shared on confirmation',
    formatLabel: 'Parent Webinar · 45 min + Q&A',
    summary:
      'An honest review of how admissions teams assess hybrid IBCP transcripts combining Pearson BTEC or SCAD credits with two or three Diploma subjects, including equivalency considerations.',
    agenda: [
      'Comparing IBCP against the six-subject Diploma in real admissions reviews',
      'Documenting vocational credit value for UCAS, US, and European portals',
      'Key questions to raise early with your school university counsellor',
    ],
  },
  {
    id: 'web-3',
    index: '03',
    title: 'Navigating BTEC Resubmission Caps & DP Mock Collisions',
    audience: 'Candidates & Parents · Year 12 Planning',
    topicTag: 'Coursework Pacing',
    scheduleLabel: 'Online briefing · Date shared on confirmation',
    formatLabel: 'Live Webinar · 45 min + Q&A',
    summary:
      'Practical calendar planning for continuous-assessment vocational pathways, reducing last-minute submission stress when internal verification dates overlap with DP exams.',
    agenda: [
      'Why continuous assessment traps students accustomed to final-exam pacing',
      'Building a single two-year deadline view across CRS, DP, and Reflective Project',
      'Red flags parents can spot early before resubmission windows close',
    ],
  },
  {
    id: 'web-4',
    index: '04',
    title: 'Personal & Professional Skills Across the Five IBO Themes',
    audience: 'CP Candidates · Core Component Overview',
    topicTag: 'PPS Core',
    scheduleLabel: 'Online briefing · Date shared on confirmation',
    formatLabel: 'Live Webinar · 45 min + Q&A',
    summary:
      'Turning Personal Development, Intercultural Understanding, Effective Communication, Thinking Processes, and Applied Ethics into habits that directly support Reflective Project analysis and interviews.',
    agenda: [
      'Overview of the five central themes inside the 90-hour PPS core',
      'Using Applied Ethics frameworks inside Reflective Project Criterion C',
      'Concise communication habits for written assessments and university interviews',
    ],
  },
];

export const FAMILY_FAQS = [
  {
    question: 'Do universities recognise the IBCP seriously compared to the full IB Diploma?',
    answer:
      'Yes, when presented accurately. Institutions across the UK, US, Europe, and increasingly the Gulf and Asia evaluate IBCP transcripts that combine accredited Career-related Studies (such as Pearson BTEC or SCAD) with selected DP HL/SL courses and the Reflective Project. Confusion tends to arise only when families leave the vocational credit load unexplained. We help document equivalency clearly from Year 1.',
  },
  {
    question: 'Where is Matrix Education based and how are sessions delivered?',
    answer:
      'We are physically based in India and work primarily with families across India and the Gulf & Dubai, while welcoming select international enquiries where scheduling aligns naturally. All guidance is delivered through one-on-one online meets and focused webinars, never crowded batch classrooms.',
  },
  {
    question: 'How is this different from standard IB Diploma tutoring?',
    answer:
      'Standard DP tutors prepare candidates for six terminal exams and the Extended Essay. The IBCP runs on a different calendar: continuous BTEC or studio-based coursework with strict resubmission rules, fewer DP subjects carrying greater weight, and a Reflective Project graded specifically on an ethical dilemma tied to the candidate’s career pathway.',
  },
  {
    question: 'Do you list fees publicly or write any part of the Reflective Project?',
    answer:
      'No to both. Engagement scope and fees are discussed directly following an initial consultation based on the candidate’s year, pathway, and requirements. Under strict IB academic-integrity standards, we never write, rewrite, paraphrase, or generate assessed work. We question, structure, review, and coach so the candidate’s own voice holds up under moderation.',
  },
];
