export const ABOUT_HERO_DATA = {
  label: "ABOUT THE INSTITUTE",
  heading: "THE STORY BEHIND THE VISION.",
  secondaryHeading: "A journey into the world of cinema.",
  scriptAccent: "Creating cinematic visions.",
  /**
   * Editable placeholder introductory copy — replace with officially approved
   * institutional text when provided. Contains no invented history or claims.
   */
  description:
    "Deviradhamani Institute of Film Technology in Thoraipakkam, Chennai is dedicated to practical, production-oriented filmmaking education—uniting ten interconnected film disciplines, six cinema languages, and a residential Gurukulam environment.",
  videoClips: [
    "/videos/about-intro.mp4",
    "/videos/about-intro-2.mp4",
    "/videos/about-intro-3.mp4",
  ],
  posterSrc: "/images/hero-poster.jpg",
  posterAlt:
    "Cinematographer silhouette with rigged cinema camera in dramatic studio lighting",
  maxPlaybackCycles: 3,
} as const;

export const DIRECTOR_MESSAGE_DATA = {
  label: "A MESSAGE FROM LEADERSHIP",
  heading: "MESSAGE FROM THE DIRECTOR",
  editorialHeadline: "WHERE CREATIVITY MEETS TECHNOLOGY",
  scriptAccent: "A vision for tomorrow.",
  portraitSrc: "/images/director-portrait.jpg",
  portraitAlt:
    "Director of Deviradhamani Institute of Film Technology seated in office",
  paragraphs: [
    "Welcome to the Film Technology Institute, where passion for cinema meets professional learning. We are committed to nurturing creative minds and developing the technical expertise required to shape the future of the film and media industry.",
    "Cinema is more than entertainment. It is a powerful medium of storytelling, creativity, innovation, and technology. Our vision is to provide aspiring filmmakers with the knowledge, practical skills, and creative confidence to transform their ideas into compelling visual experiences.",
  ],
  highlightNote:
    "Practical learning, creative excellence, technical expertise, and industry-focused training — empowering the next generation of filmmakers, visual storytellers, and media professionals.",
  directorName: "ADITYA SAMPATHRAJ",
  directorDesignation: "DIRECTOR · DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY",
} as const;

export const VISION_MISSION_DATA = {
  label: "PHILOSOPHY & PURPOSE",
  vision: {
    number: "01",
    heading: "OUR VISION",
    accent: "Shaping future storytellers.",
    body: "To provide aspiring filmmakers with the knowledge, practical skills, and creative confidence to transform their ideas into compelling visual experiences—bridging artistic storytelling with modern film technology.",
  },
  mission: {
    number: "02",
    heading: "OUR MISSION",
    accent: "Discipline, craft & production.",
    body: "To deliver production-oriented filmmaking education across ten interconnected disciplines and six cinema languages within a compulsory residential Gurukulam—combining daily workshops, indoor mock shoots, and live industry exposure.",
  },
} as const;

export const FILMSTRIP_FRAME_LABELS = [
  "01 · DIRECTION",
  "02 · AI MEDIA",
  "03 · ACTING",
  "04 · CINE MUSIC",
  "05 · CHOREOGRAPHY",
  "06 · VFX & EDIT",
  "07 · AD FILMS",
  "08 · SCREENPLAY",
] as const;
