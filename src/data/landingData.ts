export type ModuleId =
  | 'attendance'
  | 'fee-billing'
  | 'exam-results'
  | 'role-portals'
  | 'parent-portal'
  | 'ai-insights';

export interface ModuleItem {
  id: ModuleId;
  label: string;
  title: string;
  shortDescription: string;
  description: string;
  metricStrip: string;
  ctaLabel: string;
}

export const MODULES: ModuleItem[] = [
  {
    id: 'attendance',
    label: 'Attendance',
    title: 'Location-verified attendance',
    shortDescription:
      'GPS-verified roll call prevents proxy marking across classrooms.',
    description:
      'Set campus latitude, longitude, and a geofence radius from 25m to 5,000m. Haversine verification confirms every roll call originates inside campus boundaries.',
    metricStrip: '98.6% GPS-verified today',
    ctaLabel: 'Test GPS geofence in ERP',
  },
  {
    id: 'fee-billing',
    label: 'Fee Billing',
    title: 'Automated fee billing & receipts',
    shortDescription:
      'Automated WhatsApp reminders & instant UPI reconciliation.',
    description:
      'Generate term-wise tuition, lab, and hostel schedules, reconcile partial payments, and issue verifiable digital receipts for every student cohort.',
    metricStrip: 'Auto-reminder: Active',
    ctaLabel: 'Open Fee Ledger in ERP',
  },
  {
    id: 'exam-results',
    label: 'Exam Results',
    title: 'Grading & exam result publishing',
    shortDescription:
      'Publish digital report cards & cohort analytics in one click.',
    description:
      'Configure internal assessment weights, practical labs, and final grade curves. Publish verified report cards and GPA transcripts across batches in one click.',
    metricStrip: 'Term II results published',
    ctaLabel: 'View Exam Gradebook in ERP',
  },
  {
    id: 'role-portals',
    label: 'Role Portals',
    title: 'Six role-based portals',
    shortDescription:
      'Six role-based portals with strict multi-institution isolation.',
    description:
      'Dean, Campus Admin, Finance, Faculty, Student, and Parent portals ship configured out of the box, each strictly isolated to your institution.',
    metricStrip: 'Dean · Faculty · Student · Parent',
    ctaLabel: 'Switch roles in Live ERP',
  },
  {
    id: 'parent-portal',
    label: 'Parent Portal',
    title: 'Multi-child parent portal',
    shortDescription:
      'Track multiple children, attendance, and receipts from one account.',
    description:
      'Families with multiple children enrolled across different classes or divisions track attendance, published results, and fee dues from one unified login.',
    metricStrip: '4.9/5 Parent App Rating',
    ctaLabel: 'Preview Parent Portal',
  },
  {
    id: 'ai-insights',
    label: 'AI Insights',
    title: 'AI operational intelligence',
    shortDescription:
      'Proactive AI alerts for attendance drops and fee anomalies.',
    description:
      'Spot students drifting below attendance thresholds before exams, prioritize overdue tuition follow-ups, and query your live campus data in plain English.',
    metricStrip: '148 schedules clash-free',
    ctaLabel: 'Open AI Analyst in ERP',
  },
];

export interface ProofMetric {
  value: string;
  label: string;
}

export const PROOF_METRICS: ProofMetric[] = [
  { value: '50+', label: 'Institutions' },
  { value: '25,000+', label: 'Active Students' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '40%', label: 'Time Saved' },
];

export const TRUSTED_CAMPUSES = [
  'Delhi Public Academy',
  "St. Xavier's",
  'Apex Coaching',
];

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: WorkflowStep[] = [
  {
    number: '01.',
    title: 'Register your institution',
    description:
      'Create an isolated workspace for your school, college, or coaching centre.',
  },
  {
    number: '02.',
    title: 'Add people and batches',
    description:
      'Organize staff, students, and parents into structured academic cohorts.',
  },
  {
    number: '03.',
    title: 'Run daily operations',
    description:
      'Verify GPS roll call, reconcile fees, publish results, and track AI alerts.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'free',
    question: 'Is EduCore AI free to use right now?',
    answer:
      'Yes. EduCore AI is currently completely free of cost for schools, colleges, and coaching centres, including all six role portals, GPS attendance, fee management, and AI insights.',
  },
  {
    id: 'gps',
    question: 'How does GPS-verified attendance prevent proxy marking?',
    answer:
      'Roll-call check-ins verify device coordinates against your campus latitude and longitude using Haversine distance calculation within your chosen 25m to 5,000m geofence radius, blocking off-campus entries automatically.',
  },
  {
    id: 'parents',
    question: 'Can parents track multiple children from one account?',
    answer:
      'Yes. Parents can link multiple children enrolled across different grades or sections under a single unified login to view attendance percentages, published exam grades, and fee statements.',
  },
];

export const INSTITUTION_TYPES = [
  'College / University',
  'School (K-12)',
  'Coaching Centre',
  'Vocational Institute',
];

export const ROLE_PORTAL_DETAILS: Record<
  string,
  { scope: string; capabilities: string }
> = {
  Dean: {
    scope: 'Institution-wide academic & retention oversight',
    capabilities:
      'Approve exam publishing, monitor cohort attendance, and review AI risk alerts.',
  },
  Admin: {
    scope: 'Campus operations & cohort directory',
    capabilities:
      'Configure GPS geofence radius, onboard faculty batches, and manage timetables.',
  },
  Finance: {
    scope: 'Tuition billing, scholarships & reconciliation',
    capabilities:
      'Issue term invoices, verify UTR/card receipts, and prioritize overdue arrears.',
  },
  Faculty: {
    scope: 'Classroom roll call & assessment grading',
    capabilities:
      'Open live GPS attendance windows and submit internal or exam subject marks.',
  },
  Student: {
    scope: 'Personal schedule, check-ins & transcripts',
    capabilities:
      'Mark geofenced attendance, download fee receipts, and view GPA results.',
  },
  Parent: {
    scope: 'Unified multi-child family view',
    capabilities:
      'Track sibling attendance, review report cards, and settle pending term dues.',
  },
};
