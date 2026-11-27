import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faArrowsRotate,
  faAward,
  faBars,
  faBroadcastTower,
  faBullhorn,
  faCamera,
  faCertificate,
  faCheckDouble,
  faCircleInfo,
  faCirclePlay,
  faClipboardList,
  faClock,
  faComments,
  faDesktop,
  faDisplay,
  faDownload,
  faEnvelope,
  faFileLines,
  faFilm,
  faFlask,
  faGears,
  faGlobe,
  faGraduationCap,
  faHandshake,
  faHeadset,
  faLanguage,
  faLaptopCode,
  faLayerGroup,
  faLightbulb,
  faLink,
  faLocationDot,
  faNetworkWired,
  faPalette,
  faPaperPlane,
  faPeopleGroup,
  faPlug,
  faSchool,
  faScrewdriverWrench,
  faServer,
  faShieldHalved,
  faSliders,
  faStar,
  faTruckFast,
  faTv,
  faUsersGear,
  faVideo,
  faWandMagicSparkles,
  faWifi,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faLinkedinIn,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

export const SKILL_FA_ICONS: Record<string, IconDefinition> = {
  // Broadcast & Streaming
  "Broadcast & Live Production": faBroadcastTower,
  "Multi-Camera Production": faVideo,
  "Video Switching (Blackmagic ATEM)": faSliders,
  "Video Routing & Encoding": faServer,
  "Live Streaming (OBS Studio & vMix)": faCirclePlay,
  Wirecast: faTv,
  Redundansi: faArrowsRotate,

  // Arahan Teknis & Manajemen Acara
  "Event Production Management": faLayerGroup,
  "Technical Direction": faHeadset,
  "Technical Show Direction": faBullhorn,
  "Show Calling": faComments,
  "Rundown Management & Synchronization": faClipboardList,
  "Stage Management": faPeopleGroup,
  "Event Logistics": faTruckFast,
  "Vendor Management": faHandshake,
  "Crew Coordination": faUsersGear,

  // Audio Visual & Infrastruktur
  "Audio-Visual Integration": faPlug,
  "Audio Mixer & LED/Videotron Integration": faDisplay,
  "Hybrid Event Production": faGlobe,
  "Production Equipment Setup": faGears,
  "LAN/WLAN": faNetworkWired,
  Bandwidth: faWifi,

  // Software & Konten
  "Blackmagic ATEM Switcher": faSliders,
  "OBS Studio": faCirclePlay,
  vMix: faDesktop,
  "Adobe Premiere Pro": faFilm,
  "After Effects": faWandMagicSparkles,
  Canva: faPalette,

  // Personal & Bahasa
  Kepemimpinan: faStar,
  "Koordinasi Tim": faUsersGear,
  Komunikasi: faComments,
  "Manajemen Waktu": faClock,
  "Pemecahan Masalah": faScrewdriverWrench,
  "Kerja Sama Tim": faHandshake,
  Adaptabilitas: faArrowsRotate,
  Ketelitian: faCheckDouble,
  "Pengambilan Keputusan": faLightbulb,
  "Manajemen Tekanan": faShieldHalved,
  "Bahasa Indonesia (Aktif)": faLanguage,
  "Bahasa Inggris (EPrT 403)": faLanguage,

  // Capstone IoT
  ESP32: faLaptopCode,
  Kamera: faCamera,
  "YOLO Computer Vision": faLightbulb,
  "Sensor Ultrasonik": faWifi,
  "Aktuator Servo": faGears,
  "Protokol MQTT": faNetworkWired,
  "Aplikasi Seluler": faDisplay,
};

export function getCertIcon(code: string): IconDefinition {
  const c = code.toUpperCase();
  if (c === "E") return faLanguage;
  if (c === "IN") return faLaptopCode;
  if (c === "LAB") return faFlask;
  if (c === "OPS") return faTruckFast;
  if (c === "ST") return faFileLines;
  if (c === "LS") return faBroadcastTower;
  return faCertificate;
}

export function getLinkIcon(title: string): IconDefinition {
  const t = title.toLowerCase();
  if (t.includes("linkedin")) return faLinkedinIn;
  if (t.includes("email") || t.includes("surel")) return faEnvelope;
  if (t.includes("instagram")) return faInstagram;
  if (t.includes("cv") || t.includes("resume")) return faFileLines;
  return faLink;
}

export const UI_ICONS = {
  bars: faBars,
  close: faXmark,
  email: faEnvelope,
  whatsapp: faWhatsapp,
  linkedin: faLinkedinIn,
  instagram: faInstagram,
  location: faLocationDot,
  send: faPaperPlane,
  award: faAward,
  video: faVideo,
  camera: faCamera,
  download: faDownload,
  info: faCircleInfo,
  graduation: faGraduationCap,
  school: faSchool,
};

