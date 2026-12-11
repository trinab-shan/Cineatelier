export interface GalleryFrame {
  number: string;
  title: string;
  caption: string;
  kind: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  sizeClass: string;
}

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    number: "01",
    title: "Location & Crew",
    caption: "Wide monochrome framing on location",
    kind: "image",
    src: "/images/disciplines-production.jpg",
    alt: "Silhouetted film crew gathered around a cinema camera on a coastal location",
    sizeClass: "w-[82vw] sm:w-[60vw] lg:w-[44vw] aspect-[16/10]",
  },
  {
    number: "02",
    title: "Celluloid Heritage",
    caption: "35mm film reel and tactile motion",
    kind: "image",
    src: "/images/institute-intro.jpg",
    alt: "Close-up of a metal 35mm film reel and tangled celluloid film strips",
    sizeClass: "w-[68vw] sm:w-[40vw] lg:w-[25vw] aspect-[3/4]",
  },
  {
    number: "03",
    title: "Stage & Lighting",
    caption: "Auditorium rig and atmospheric backdrop",
    kind: "image",
    src: "/images/disciplines-stage.jpg",
    alt: "Stage lighting truss and camera operator silhouette against an illuminated LED backdrop",
    sizeClass: "w-[78vw] sm:w-[52vw] lg:w-[34vw] aspect-[4/3]",
  },
  {
    number: "04",
    title: "The Cinematographer",
    caption: "Backlit camera craft in shadow",
    kind: "image",
    src: "/images/hero-poster.jpg",
    alt: "Backlit silhouette of a cinematographer holding a rigged cinema camera",
    sizeClass: "w-[72vw] sm:w-[44vw] lg:w-[28vw] aspect-square",
  },
  {
    number: "05",
    title: "Lens Study — Motion Preview",
    caption: "Click to preview studio camera reel",
    kind: "video",
    src: "/videos/shot-01-camera.mp4",
    poster: "/images/hero-poster.jpg",
    alt: "Studio close-up of a cinema camera lens in low-key lighting",
    sizeClass: "w-[84vw] sm:w-[62vw] lg:w-[42vw] aspect-[16/9]",
  },
];
