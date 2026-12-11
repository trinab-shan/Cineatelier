export interface HeroVideoClip {
  id: string;
  title: string;
  src: string;
  durationLabel: string;
}

export const HERO_VIDEO_SEQUENCE: HeroVideoClip[] = [
  {
    id: "intro",
    title: "Institute Emblem",
    src: "/videos/Intro.mp4",
    durationLabel: "7.9s",
  },
  {
    id: "camera",
    title: "The Cinema Lens",
    src: "/videos/shot-01-camera.mp4",
    durationLabel: "4.1s",
  },
  {
    id: "actor",
    title: "Performance & Frame",
    src: "/videos/shot-03-actor.mp4",
    durationLabel: "2.6s",
  },
  {
    id: "production",
    title: "Horizon & Scale",
    src: "/videos/shot-04-production.mp4",
    durationLabel: "~9.0s",
  },
  {
    id: "finale",
    title: "Atmospheric Noir",
    src: "/videos/shot-05-finale.mp4",
    durationLabel: "15.0s",
  },
];

export const HERO_POSTER = "/images/hero-poster.jpg";
