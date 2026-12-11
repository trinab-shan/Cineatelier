export interface DisciplineItem {
  number: string;
  title: string;
  focus: string;
}

export const DIRECTION_DISCIPLINES: DisciplineItem[] = [
  {
    number: "01",
    title: "Film and Movie Direction",
    focus: "Visual storytelling, shot composition, and creative leadership on set.",
  },
  {
    number: "02",
    title: "Movie Concepts, Screenplay & Dialogue",
    focus: "Narrative architecture, character voice, and screenwriting craft.",
  },
];

export const PERFORMANCE_DISCIPLINES: DisciplineItem[] = [
  {
    number: "03",
    title: "Acting & Modelling",
    focus: "Screen presence, emotional truth, camera blocking, and expressive poise.",
  },
  {
    number: "04",
    title: "Dancing & Stunts",
    focus: "Dynamic physical choreography, rhythm, and controlled action movement.",
  },
  {
    number: "05",
    title: "Traditional, Modern & Contemporary Dancing",
    focus: "Classical roots fused with contemporary cinematic movement languages.",
  },
];

export const MUSIC_DISCIPLINES: DisciplineItem[] = [
  {
    number: "06",
    title: "Cine Music Composition & BGM Technologies",
    focus: "Original scoring, background textures, and modern audio production.",
  },
];

export const DIGITAL_DISCIPLINES: DisciplineItem[] = [
  {
    number: "07",
    title: "AI Video & Audio Editing and Creation",
    focus: "Next-generation generative media workflows and intelligent post-production.",
  },
  {
    number: "08",
    title: "Movie Editing, Computer Graphics & Animation",
    focus: "Rhythmic montage, visual effects, and dimensional motion craft.",
  },
];

export const PRODUCTION_DISCIPLINES: DisciplineItem[] = [
  {
    number: "09",
    title: "Advertisement Film Creation",
    focus: "High-impact commercial storytelling, brand aesthetics, and concise pacing.",
  },
  {
    number: "10",
    title: "Web Series & Television Serial Production",
    focus: "Episodic narrative structure, multi-camera workflows, and series production.",
  },
];
