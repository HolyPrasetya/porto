export type ProjectAccent = "huni" | "stride" | "stroom" | "sijak" | "default";

export type Project = {
  id: string;
  accent: ProjectAccent;
  category: string; // e.g. "Home Technology"
  name: string;
  stack: string; // short mono line
  role: string;
  scope: string;
  year: string;
  summary: string;
  description: string;
  highlights: string[];
  /** "What I did": my own contribution, one entry per area of work */
  did?: { area: string; text: string }[];
  /** headline numbers shown big in the detail view */
  metrics?: { label: string; from: string; to: string }[];
  tech: string[];
  image: string;
  /** "contain" shows the full image on a coloured panel instead of cropping */
  fit?: "cover" | "contain";
  panel?: string;
  /** source image is small: show it smaller so it stays sharp */
  lowRes?: boolean;
  position?: string;
  links: { label: string; href: string }[];
};

export const featured: Project[] = [
  {
    id: "stride",
    accent: "stride",
    category: "Mobility & Connectivity",
    name: "STRIDE",
    stack: "Motorcycle Touring · Real-time · Offline",
    role: "UI/UX Designer & Tech Engineer",
    scope: "Team project",
    year: "2026",
    summary:
      "A connected riding experience built around group navigation and rider communication.",
    description:
      "STRIDE is a touring app for riding groups with real-time rider tracking, shared navigation, voice communication, and crash detection. I worked as Tech Engineer and UI/UX Designer, and it is published on the App Store.",
    highlights: [
      "Real-time rider tracking and shared navigation",
      "Voice communication and crash detection",
      "Offline communication with Wi-Fi Aware",
    ],
    tech: ["Swift", "Go", "MapKit", "App Intents", "WebRTC", "Wi-Fi Aware"],
    did: [
      {
        area: "Technical research",
        text: "Researched and evaluated APIs and communication technologies, including Wi-Fi Aware, to make offline communication between riders possible.",
      },
      {
        area: "UI/UX design",
        text: "Designed the interfaces and end-to-end user flows for motorcycle touring, prioritizing visibility, accessibility, and usability under direct sunlight.",
      },
      {
        area: "Quality assurance",
        text: "Ran usability and performance tests to find battery optimization opportunities and keep the app reliable on long tours.",
      },
    ],
    image: "/images/work/Stride.png",
    fit: "contain",
    panel: "#0b1220",
    lowRes: true,
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/id/app/stride-touring-app/id6835531980",
      },
    ],
  },
  {
    id: "huni",
    accent: "huni",
    category: "Home Technology",
    name: "Huni",
    stack: "2D/3D Home Survey · iOS · RoomPlan",
    role: "iOS Developer & Product Manager",
    scope: "Team project",
    year: "2026",
    summary:
      "A home survey experience combining spatial scanning and 2D/3D room visualization.",
    description:
      "Huni lets people survey a home by scanning rooms with RoomPlan and LiDAR, then review them as 2D and 3D floor plans. I served as both iOS Developer and Product Manager, from the first conversations with industry experts to the App Store launch.",
    highlights: [
      "Published on the Apple App Store",
      "2D/3D room visualization using RoomPlan and AR",
      "Product management and iOS development",
    ],
    tech: ["Swift", "SwiftUI", "RoomPlan", "LiDAR", "ARKit"],
    did: [
      {
        area: "Product discovery",
        text: "Started the product from conversations with property industry experts, looking for real market opportunities, then translated what I learned into MVP requirements.",
      },
      {
        area: "iOS development",
        text: "Integrated Apple's RoomPlan API and LiDAR to generate accurate, customizable 2D/3D floor plans, and contributed to building and launching Huni's MVP V1 on the App Store.",
      },
      {
        area: "Product roadmapping",
        text: "Wrote the post-launch roadmap: documented improvement opportunities and prioritized the enhancements planned for early 2027.",
      },
    ],
    image: "/images/work/Huni.png",
    fit: "contain",
    panel: "#f2f2f0",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/id/app/huni-2d-3d-home-survey/id6792491140",
      },
    ],
  },
  {
    id: "stroom",
    accent: "stroom",
    category: "Education & AR",
    name: "STROOM",
    stack: "AR Education · SwiftUI · RealityKit",
    role: "Tech Lead",
    scope: "Team project, with CK Education",
    year: "2026",
    summary:
      "An AR learning app that teaches kids electricity through car lighting systems.",
    description:
      "Built in collaboration with CK Education, STROOM teaches electricity concepts through an interactive car-repair experience in AR. I was Tech Lead.",
    highlights: [
      "Core AR interactions and circuit building/validation",
      "Real-time lighting simulation",
      "Persistent learning progress",
    ],
    tech: ["SwiftUI", "ARKit", "RealityKit", "MVVM + ECS"],
    did: [
      {
        area: "Technical leadership",
        text: "Led the development of an interactive 3D electricity app with CK Education, setting the architecture and direction across SwiftUI, ARKit, and RealityKit.",
      },
      {
        area: "Performance optimization",
        text: "Profiled AR rendering and resource use with Xcode Instruments, then moved the app to an MVVM + ECS architecture, cutting CPU usage and memory consumption sharply.",
      },
    ],
    metrics: [
      { label: "CPU usage", from: "280%+", to: "80–100%" },
      { label: "Memory", from: "~1.5 GB", to: "600–800 MB" },
    ],
    image: "/images/work/STROOM-preview.png",
    fit: "contain",
    panel: "#ece8e3",
    links: [],
  },
  {
    id: "sijak",
    accent: "sijak",
    category: "Sports Technology",
    name: "SiJak",
    stack: "Product Management · Digital Scoring",
    role: "Product Manager",
    scope: "Team project",
    year: "2026",
    summary:
      "A digital sparring scoring system translating the Taekwondo judging workflow into software.",
    description:
      "As Product Manager I wrote the PRD and MVP demo for a digital Taekwondo scoring system: a Mac operator interface and three iPhone judge consoles connected with Multipeer Connectivity, paired through Room ID and QR code.",
    highlights: [
      "Product requirements document (PRD) and MVP demo",
      "Mac operator interface and three iPhone judge consoles",
      "Room ID and QR-code pairing",
    ],
    tech: ["Multipeer Connectivity", "SwiftUI", "PRD"],
    did: [
      {
        area: "Product requirements",
        text: "Wrote the PRD and built the MVP demo, translating the Taekwondo judging workflow into software.",
      },
      {
        area: "Multi-device design",
        text: "Shaped the product around a Mac operator interface and three iPhone judge consoles connected with Multipeer Connectivity.",
      },
      {
        area: "Pairing flow",
        text: "Defined how devices join a match: Room ID and QR-code pairing.",
      },
    ],
    image: "/images/work/SiJak.png",
    fit: "contain",
    panel: "#2a1250",
    links: [],
  },
];

export const more: Project[] = [
  {
    id: "soulace",
    accent: "default",
    category: "Wellness",
    name: "Soulace",
    stack: "Agora · Firebase · MVVM",
    role: "Tech Lead",
    scope: "Team project",
    year: "2026",
    summary: "A social yoga app with group real-time video and authentication.",
    description:
      "A social wellness platform connecting people through group video calls and real-time interaction, using MVVM with Agora and Firebase.",
    highlights: ["Group real-time video communication", "User authentication with Firebase"],
    tech: ["SwiftUI", "Agora", "Firebase", "MVVM"],
    did: [
      {
        area: "Technical leadership",
        text: "Led the development of a social wellness platform with real-time video communication and group management.",
      },
      {
        area: "Backend integration",
        text: "Integrated Agora for real-time video calls and shared video streaming, and implemented Firebase Authentication for sign-in.",
      },
    ],
    image: "/images/work/Soulace.png",
    position: "object-top",
    links: [],
  },
  {
    id: "soulace-alt",
    accent: "default",
    category: "Wellness · Design",
    name: "Soulace — Alternate Version",
    stack: "UI/UX · User flow",
    role: "UI/UX Designer",
    scope: "Team project",
    year: "2026",
    summary: "A mindful stretching app designed from body-tension mapping to session completion.",
    description:
      "A guided yoga and stretching concept that helps users relieve body tension. I designed the complete user flow, from body-tension mapping to session playback and completion feedback.",
    highlights: ["Complete user flow design", "Session playback and completion feedback"],
    tech: ["Figma", "UI/UX"],
    did: [
      {
        area: "UI/UX design",
        text: "Designed the complete user flow: body-tension mapping, guided session playback, and completion feedback.",
      },
    ],
    image: "/images/work/SoulaceAltVer.png",
    position: "object-top",
    links: [],
  },
  {
    id: "sync-or-sink",
    accent: "default",
    category: "Games",
    name: "Sync or Sink",
    stack: "Offline multiplayer · Real-time",
    role: "Developer",
    scope: "Individual project",
    year: "2026",
    summary: "A collaborative offline multiplayer mini game for two players.",
    description:
      "A multiplayer interactive game focused on collaboration and real-time gameplay between two players, developed independently.",
    highlights: ["Independently developed", "Real-time player experience"],
    tech: ["Swift", "Multiplayer"],
    did: [
      {
        area: "End-to-end development",
        text: "Independently built a collaborative two-player game with real-time, offline multiplayer gameplay.",
      },
    ],
    image: "/images/work/SyncOrSink.png",
    position: "object-top",
    links: [],
  },
  {
    id: "aqualyze",
    accent: "default",
    category: "IoT & Research",
    name: "Aqualyze",
    stack: "Flutter · IoT · MQTT",
    role: "App Designer & Tester",
    scope: "Team project",
    year: "2025",
    summary: "Real-time water quality monitoring for recirculating aquaculture systems.",
    description:
      "An IoT water quality monitor for mangrove crab farming that tracks temperature, pH, dissolved oxygen, and turbidity in real time via ATmega328P and ESP8266/MQTT, with a LINE bot for alerts. It led to a published paper, a copyright registration, and an APICTA 2025 finalist place.",
    highlights: ["Paper published at ICCSCI 2025", "Copyright registered (HAKI) 2025", "APICTA 2025 international finalist"],
    tech: ["Flutter", "Node.js", "MQTT", "ESP8266"],
    image: "/images/projects/aqualyze.png",
    links: [
      { label: "GitHub", href: "https://github.com/HolyPrasetya/Aqualyze" },
      { label: "Paper", href: "/images/projects/aqualyze-paper.png" },
    ],
  },
  {
    id: "leafspark",
    accent: "default",
    category: "AI",
    name: "LeafSpark",
    stack: "Flutter · CNN · Flask",
    role: "App Designer & Tester",
    scope: "Team project",
    year: "2024",
    summary: "AI-powered plant disease detection from leaf images.",
    description:
      "A plant disease detection app for farmers using a CNN model to analyze leaf images in real time. I designed the UI/UX in Figma and tested the scanning and navigation flows.",
    highlights: ["CNN-based real-time detection", "UI/UX designed in Figma"],
    tech: ["Flutter", "Figma", "CNN", "Flask API"],
    image: "/images/projects/leafspark.png",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/HolyPrasetya/AOL-LeafSpark-Software-Engineering",
      },
    ],
  },
  {
    id: "crabs-last-haven",
    accent: "default",
    category: "Games",
    name: "Crab's Last Haven",
    stack: "Unity · C# · 2D",
    role: "Game Developer",
    scope: "Team project",
    year: "2025",
    summary: "A 2D top-down survival adventure built in Unity.",
    description:
      "My first game development project: Finn, a crab farmer, searches the forest for his missing crab through three levels with combat, stealth, and camouflage mechanics.",
    highlights: ["Object interaction and level progression", "Three levels"],
    tech: ["Unity", "C#"],
    image: "/images/projects/crabs-last-haven.png",
    links: [{ label: "Play on itch.io", href: "https://holpras.itch.io/crabs-last-haven" }],
  },
  {
    id: "diamondcut",
    accent: "default",
    category: "Web",
    name: "DiamondCut Motors",
    stack: "HTML · CSS · JavaScript",
    role: "Frontend Developer & UI/UX Designer",
    scope: "Project",
    year: "2024",
    summary: "A car showroom website, designed in Figma and built from scratch.",
    description:
      "A web-based car showroom platform with Home, Cars, Showroom, About, and Sign In pages. My first website, designed in Figma and developed with HTML, CSS, and JavaScript.",
    highlights: ["Designed in Figma, built by hand"],
    tech: ["HTML", "CSS", "JavaScript", "Figma"],
    image: "/images/projects/diamondcut.png",
    links: [{ label: "GitHub", href: "https://github.com/HolyPrasetya/DiamondCut-Motors" }],
  },
  {
    id: "uiux",
    accent: "default",
    category: "Design",
    name: "UI/UX Design Showcase",
    stack: "Figma · Sketch",
    role: "UI/UX Designer",
    scope: "10+ design projects",
    year: "2024",
    summary: "Interface concepts: ZenVita, Eventy, SpareCraft, and ThriftFinds.",
    description:
      "A collection of 10+ interface design projects and prototypes made in Figma and Sketch, including ZenVita (health tracking), Eventy (event organizer), SpareCraft (auto repair booking), and ThriftFinds (secondhand shopping).",
    highlights: ["10+ design projects and prototypes"],
    tech: ["Figma", "Sketch"],
    image: "/images/projects/uiux-showcase.png",
    links: [],
  },
];

export const allProjects: Project[] = [...featured, ...more];
