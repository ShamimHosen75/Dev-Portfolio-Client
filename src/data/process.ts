export type ProcessStep = {
  num: string;
  title: string;
  short: string;
  timeline: string;
  detail: string;
  deliverables: string[];
};

export const processSteps: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery & Scope',
    short: 'Requirements, technical feasibility, and milestone roadmap.',
    timeline: '2 – 4 Days',
    detail:
      'We align on business goals, user flows, edge cases, and technical constraints before writing a single line of code—eliminating scope creep early.',
    deliverables: ['Product Spec', 'Tech Stack Plan', 'Milestone Roadmap', 'Cost & Timeline'],
  },
  {
    num: '02',
    title: 'Architecture & UI',
    short: 'Database schema, wireframes, and responsive design system.',
    timeline: '4 – 7 Days',
    detail:
      'Designing clean relational data models, API contracts, and high-contrast responsive interfaces tailored for both desktop and mobile users.',
    deliverables: ['DB Schema (ERD)', 'API Contracts', 'UI Wireframes', 'Design System'],
  },
  {
    num: '03',
    title: 'Agile Build & Sprints',
    short: 'Weekly demos, clean modular code, and transparent updates.',
    timeline: '2 – 5 Weeks',
    detail:
      'Iterative full-stack or desktop engineering with structured Git commits, staging previews every week, and clear progress visibility.',
    deliverables: ['Weekly Demos', 'Modular Codebase', 'Staging Preview', 'Progress Reports'],
  },
  {
    num: '04',
    title: 'QA, Launch & Support',
    short: 'Performance audit, deployment, and post-launch care.',
    timeline: '3 – 5 Days + Ongoing',
    detail:
      'End-to-end testing, security and speed optimization, zero-downtime production launch, and dedicated post-launch maintenance.',
    deliverables: ['QA Checklist', 'Production Deploy', 'Documentation', 'Post-Launch SLA'],
  },
];
