export interface CinemaLanguage {
  id: "en" | "ta" | "te" | "kn" | "ml" | "hi";
  langTag: string;
  label: string;
  native: string;
  name: string;
  statement: string;
}

export const INTRO_DISCIPLINES: string[] = [
  "Film and movie direction",
  "AI video and audio editing and creation",
  "Acting and modelling",
  "Cine music composition and BGM technologies",
  "Dancing and stunts",
  "Movie editing, computer graphics and animation",
  "Advertisement film creation",
  "Movie concepts, screenplay and dialogue",
  "Traditional, modern and contemporary dancing",
  "Web series and television serial production",
];

export const CINEMA_LANGUAGES: CinemaLanguage[] = [
  {
    id: "en",
    langTag: "en",
    label: "English",
    native: "EN",
    name: "English",
    statement:
      "Film training in six languages across regional, national and international cinema traditions.",
  },
  {
    id: "ta",
    langTag: "ta",
    label: "Tamil",
    native: "தமிழ்",
    name: "Tamil",
    statement:
      "பிராந்திய, தேசிய மற்றும் சர்வதேசத் திரைப்பட மரபுகளை உள்ளடக்கிய ஆறு மொழித் திரைப்படப் பயிற்சி.",
  },
  {
    id: "te",
    langTag: "te",
    label: "Telugu",
    native: "తెలుగు",
    name: "Telugu",
    statement:
      "ప్రాంతీయ, జాతీయ మరియు అంతర్జాతీయ సినీ సంప్రదాయాలను ఆవరించే ఆరు భాషల్లో చలనచిత్ర శిక్షణ.",
  },
  {
    id: "kn",
    langTag: "kn",
    label: "Kannada",
    native: "ಕನ್ನಡ",
    name: "Kannada",
    statement:
      "ಪ್ರಾದೇಶಿಕ, ರಾಷ್ಟ್ರೀಯ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಚಲನಚಿತ್ರ ಪರಂಪರೆಗಳನ್ನು ಒಳಗೊಂಡ ಆರು ಭಾಷೆಗಳ ಚಲನಚಿತ್ರ ತರಬೇತಿ.",
  },
  {
    id: "ml",
    langTag: "ml",
    label: "Malayalam",
    native: "മലയാളം",
    name: "Malayalam",
    statement:
      "പ്രാദേശിക, ദേശീയ, അന്തർദേശീയ ചലച്ചിത്ര പാരമ്പര്യങ്ങൾ ഉൾക്കൊള്ളുന്ന ആറു ഭാഷകളിലുള്ള ചലച്ചിത്ര പരിശീലനം.",
  },
  {
    id: "hi",
    langTag: "hi",
    label: "Hindi",
    native: "हिन्दी",
    name: "Hindi",
    statement:
      "क्षेत्रीय, राष्ट्रीय और अंतरराष्ट्रीय सिनेमा परंपराओं को समेटे छह भाषाओं में फिल्म प्रशिक्षण।",
  },
];
