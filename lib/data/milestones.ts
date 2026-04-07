export type MilestoneStatus = "Completed" | "In Progress" | "Upcoming";

export interface Milestone {
  id: string;
  period: string;
  week: string;
  phase: string;
  title: string;
  activities: string[];
  deliverable: string;
  payment?: string;
  kpi: string;
  status: MilestoneStatus;
}

export const milestones: Milestone[] = [
  {
    id: "m1",
    period: "1–7 Apr 2026",
    week: "Week 1",
    phase: "Discovery / Kickoff",
    title: "Sign SOW & Kick Off",
    activities: [
      "Sign Statement of Work with Denominator",
      "Align scope: registry, unique IDs, PDD upload, inverter spec",
      "Finalise pilot list (Polaris, Sterling, 3 hospitals, 3 schools)",
      "Procure connectors/loggers",
      "Stakeholder kickoff meetings",
    ],
    deliverable: "Signed SOW; prioritised pilot list; procurement order",
    payment: "Denominator $30,000 on contract signing",
    kpi: "SOW signed; 6–8 pilot targets confirmed; connectors ordered",
    status: "In Progress",
  },
  {
    id: "m2",
    period: "8–21 Apr 2026",
    week: "Weeks 2–3",
    phase: "Data Mapping & System Design",
    title: "Data Architecture & API Spec",
    activities: [
      "Denominator data mapping workshops",
      "Define project schema, PDD fields, unique ID rules",
      "Roles/permissions and API spec for inverter vendors",
      "Define acceptance criteria and test cases",
    ],
    deliverable: "Data mapping doc; API spec; acceptance criteria; registry wireframes",
    kpi: "Data spec approved; acceptance criteria signed off",
    status: "Upcoming",
  },
  {
    id: "m3",
    period: "22–30 Apr 2026",
    week: "Week 4",
    phase: "MVP Alpha Build",
    title: "MVP Alpha Delivery",
    activities: [
      "Denominator delivers MVP Alpha: registry, ID generator, registration form",
      "PDD storage and admin UI",
      "Lagos Carbon internal QA",
      "Alpha fixes list compiled",
    ],
    deliverable: "MVP Alpha demo; QA report; alpha fixes list",
    kpi: "MVP Alpha passed internal QA (go/no-go)",
    status: "Upcoming",
  },
  {
    id: "m4",
    period: "1–14 May 2026",
    week: "Weeks 5–6",
    phase: "Integration",
    title: "Inverter & Data Ingestion",
    activities: [
      "Implement ingestion for one inverter vendor",
      "Test data feed with pilot site",
      "Prepare onboarding SOP for field teams",
      "Procure/install data loggers at pilot sites",
    ],
    deliverable: "Working data ingestion for 1 vendor; onboarding SOP; logger deployment plan",
    payment: "Denominator $20,000 on Beta (feature freeze)",
    kpi: "1 live data feed; onboarding SOP ready; loggers deployed",
    status: "Upcoming",
  },
  {
    id: "m5",
    period: "15–31 May 2026",
    week: "Weeks 7–8",
    phase: "Pilot Onboarding",
    title: "First Cohort Onboarded",
    activities: [
      "Onboard 6–8 projects into registry",
      "Register projects, upload digitised PDDs",
      "Connect data feeds to live sites",
      "Run Delivery Unit (DU) conversion workshop",
    ],
    deliverable: "6–8 projects registered; digitised PDDs stored; DU formally constituted",
    kpi: "6–8 projects registered; PDDs uploaded; DU formed",
    status: "Upcoming",
  },
  {
    id: "m6",
    period: "1–14 Jun 2026",
    week: "Weeks 9–10",
    phase: "Validation & QA",
    title: "Pilot Validation",
    activities: [
      "Data completeness checks and audit trail export",
      "Unique ID issuance and role testing",
      "DU upskilling workshop #1: registry use, verification basics",
    ],
    deliverable: "Pilot validation report; audit trail exports; DU workshop materials",
    kpi: "≥4 validated pilots (data QA passed); DU workshop delivered (attendance ≥8)",
    status: "Upcoming",
  },
  {
    id: "m7",
    period: "15–30 Jun 2026",
    week: "Weeks 11–12",
    phase: "GoLive",
    title: "Production Registry Live",
    activities: [
      "Denominator deploys production registry",
      "User roles, exportable audit trail, admin controls",
      "Handover docs and training",
      "DU upskilling workshop #2: policy and regulatory roadmap",
    ],
    deliverable: "Production registry live; onboarding playbook; DU workshop #2 outputs",
    payment: "Denominator $10,000 on Production GoLive",
    kpi: "Registry live by 7 Jun; 6 validated pilots; playbook complete",
    status: "Upcoming",
  },
  {
    id: "m8",
    period: "1 Jul 2026",
    week: "Close",
    phase: "Scale Readiness",
    title: "Q3 Scale Launch",
    activities: [
      "Produce scaling playbook (phased rollout with Polaris & Sterling)",
      "Commissioner batch onboarding plan",
      "Pilot case studies and sellsheet for buyers",
      "Create 24-project pipeline",
    ],
    deliverable: "Scaling playbook; 24-project pipeline; commercial sellsheet; final reconciliation",
    kpi: "Pipeline ≥24 projects; scaling playbook approved; 3 Early Adopter Agreements signed",
    status: "Upcoming",
  },
];

export const kpis = [
  {
    id: "k1",
    label: "Pilot Projects Registered",
    target: "6–8",
    unit: "projects",
    deadline: "31 May 2026",
  },
  {
    id: "k2",
    label: "Production Registry Live",
    target: "1",
    unit: "registry",
    deadline: "7 Jun 2026",
  },
  {
    id: "k3",
    label: "Validated Pilots",
    target: "≥4",
    unit: "pilots",
    deadline: "14 Jun 2026",
  },
  {
    id: "k4",
    label: "Q3 Project Pipeline",
    target: "24",
    unit: "projects",
    deadline: "1 Jul 2026",
  },
  {
    id: "k5",
    label: "DU Workshop Attendance",
    target: "≥8",
    unit: "members/session",
    deadline: "30 Jun 2026",
  },
  {
    id: "k6",
    label: "Bank Pilot Agreements",
    target: "2",
    unit: "agreements",
    deadline: "31 Jul 2026",
  },
];
