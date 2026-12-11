export interface LearningStage {
  step: string;
  title: string;
  description: string;
}

export interface PracticalPillar {
  number: string;
  title: string;
  detail: string;
}

export const LEARNING_STAGES: LearningStage[] = [
  {
    step: "01",
    title: "LEARN",
    description: "Structured coaching and discipline-specific instruction.",
  },
  {
    step: "02",
    title: "PRACTISE",
    description: "Daily workshops and supervised technical training.",
  },
  {
    step: "03",
    title: "CREATE",
    description: "Mock shoots, auditorium sessions, and hands-on production.",
  },
  {
    step: "04",
    title: "EXPERIENCE",
    description: "Live production participation and industry exposure.",
  },
];

export const PRACTICAL_PILLARS: PracticalPillar[] = [
  {
    number: "01",
    title: "Daily Workshops & Supervised Training",
    detail:
      "Consistent day-to-day practical sessions where technique is honed under direct mentor guidance.",
  },
  {
    number: "02",
    title: "Indoor Auditorium Mock Shooting Sessions",
    detail:
      "Staged mock shoots inside the institute's in-built auditorium to practise blocking, lighting, and set discipline.",
  },
  {
    number: "03",
    title: "Live Movie Production Exposure",
    detail:
      "Direct exposure to real film production workflows through production-house tie-ups and live shooting participation.",
  },
  {
    number: "04",
    title: "Visiting Faculty & Industry Technicians",
    detail:
      "Interactive sessions led by working directors, artists, and cinema technicians sharing on-set craft.",
  },
  {
    number: "05",
    title: "Practical Camera Handling & Cinematography",
    detail:
      "Hands-on operation with cinema cameras, framing, movement, and visual composition.",
  },
  {
    number: "06",
    title: "Musical Instruments & Digital Music Composition",
    detail:
      "Practical training with musical equipment and digital BGM composition technologies.",
  },
  {
    number: "07",
    title: "Acting & Performance Training",
    detail:
      "Live acting rehearsals, performance reviews, and critical analysis in front of the camera.",
  },
];
