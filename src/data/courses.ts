export interface CourseDiscipline {
  id: string;
  number: string;
  disciplineLabel: string;
  category: string;
  title: string;
  description: string;
  syllabusStatus: "pending";
  applyHref: string;
}

export const COURSES_DATA: CourseDiscipline[] = [
  {
    id: "direction",
    number: "01",
    disciplineLabel: "Direction",
    category: "Film / Movie Direction",
    title: "Film / Movie Direction",
    description:
      "Visual storytelling, shot division, camera blocking, actor direction, and end-to-end set management on 8K digital cinema cameras.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "ai-studio",
    number: "02",
    disciplineLabel: "AI Studio",
    category: "Latest AI Video & Audio Creations",
    title: "Latest AI Video & Audio Creations",
    description:
      "Next-generation AI workflows for generative cinema visuals, smart neural movie editing, voice synthesis, and AI-assisted soundscapes.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "performance",
    number: "03",
    disciplineLabel: "Performance",
    category: "Acting / Modelling",
    title: "Acting / Modelling",
    description:
      "Method acting, camera-facing poise, emotional range, voice modulation, and daily live acting workshops inside our indoor auditorium.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "audio-lab",
    number: "04",
    disciplineLabel: "Audio Lab",
    category: "Cine Music Composing / BGM",
    title: "Cine Music Composing / BGM",
    description:
      "Hands-on training operating studio musical equipment and computerized composing suites with full digital musical instruments.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "action-craft",
    number: "05",
    disciplineLabel: "Action Craft",
    category: "Action Stunts & Martial Arts",
    title: "Action Stunts & Martial Arts",
    description:
      "Intensive combat training in Karate, Kung Fu, Kickboxing, Kalaripayattu, Silambam, plus Horse Riding, Swimming, and Boat Riding.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "post-vfx",
    number: "06",
    disciplineLabel: "Post & VFX",
    category: "Editing, CG & Animation",
    title: "Editing, CG & Animation",
    description:
      "Non-linear cinema editing, DI color grading, 3D animation, compositing, and high-impact visual special effects (VFX) for feature films.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "commercial",
    number: "07",
    disciplineLabel: "Commercial",
    category: "Ad Film Creations",
    title: "Ad Film Creations",
    description:
      "Conceptualizing, scripting, shooting, and delivering high-impact commercial advertisements, brand films, and digital campaign spots.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "writing",
    number: "08",
    disciplineLabel: "Writing",
    category: "Concepts, Screenplay & Dialogue",
    title: "Concepts, Screenplay & Dialogue",
    description:
      "Pitch development, three-act narrative architecture, scene structuring, and punchy multi-lingual dialogue writing.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "choreography",
    number: "09",
    disciplineLabel: "Choreography",
    category: "Classical & Western Dance",
    title: "Classical & Western Dance",
    description:
      "Bharatanatyam, Kuchipudi, and Kathakali paired with Western Breakdance, Salsa, Ballroom, and Hip-Hop choreography.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
  {
    id: "episodic",
    number: "10",
    disciplineLabel: "Episodic",
    category: "Web Series, TV & Reality Shows",
    title: "Web Series, TV & Reality Shows",
    description:
      "Producing, directing, and acting across episodic OTT web series, multi-camera television serials, and live reality shows.",
    syllabusStatus: "pending",
    applyHref: "/admissions",
  },
];
