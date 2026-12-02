export type TimelineEntry = {
  id: string;
  period: string;
  title: string;
  org: string;
  current?: boolean;
  body: string;
  /** project ids (from data/projects) shown as previews under the entry */
  projects?: string[];
};

export const dimensions = [
  { label: "Engineering", title: "iOS Development", text: "SwiftUI, ARKit, RealityKit, RoomPlan, MapKit" },
  { label: "Product", title: "Product Management", text: "PRDs, MVP scoping, sprints, product pitching" },
  { label: "Design", title: "UI/UX Design", text: "User flows and interfaces in Figma" },
];

export const timeline: TimelineEntry[] = [
  {
    id: "ada",
    period: "Mar 2026 — Present",
    title: "Junior iOS Developer",
    org: "Apple Developer Academy @ BINUS, Tangerang",
    current: true,
    body: "Taking products from problem discovery to implementation in an Apple-style agile environment: writing product requirements, designing the experience, then building and shipping on iOS. 6+ projects so far, with two published on the App Store.",
    projects: ["huni", "stride", "stroom", "sijak", "soulace", "sync-or-sink"],
  },
  {
    id: "aqualyze",
    period: "2025",
    title: "App Designer & Tester",
    org: "Aqualyze — IoT water quality monitoring",
    body: "Designed and tested the app for a real-time monitoring system for aquaculture. The project grew into a published paper, a copyright registration, and an international finalist place at APICTA 2025.",
    projects: ["aqualyze"],
  },
  {
    id: "foundations",
    period: "2024 — 2025",
    title: "Designer & Developer",
    org: "LeafSpark, Crab's Last Haven, UI/UX projects",
    body: "Where the product thinking started: 10+ interface design projects in Figma and Sketch, an AI plant-disease app, a 2D Unity game, and a first website built from scratch.",
    projects: ["leafspark", "crabs-last-haven", "diamondcut", "uiux"],
  },
  {
    id: "binus",
    period: "Aug 2023 — Aug 2027",
    title: "Computer Science",
    org: "BINUS University @Semarang · GPA 3.60/4.00",
    body: "Final-year student. Widia and Adaro Foundation scholarship awardee.",
  },
];
