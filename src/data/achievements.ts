export type Achievement = {
  year: string;
  title: string;
  distinction: string;
  description: string;
  image?: string;
  link?: { label: string; href: string };
};

// Ordered by importance: publications, international, scholarships, competitions, Taekwondo.
const ordered: Achievement[] = [
  {
    year: "2026",
    title: "8th ICORIS 2026",
    distinction: "Published — IEEE Xplore",
    description:
      "Alzheimer’s Disease Stage Classification from MRI Scans Using DINO-ViT and Grad-CAM++ on the OASIS Dataset.",
    image: "/images/achievements/icoris-paper.png",
    link: { label: "Read on IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11769058" },
  },
  {
    year: "2025",
    title: "ICCSCI 2025",
    distinction: "Published paper",
    description:
      "Aqualyze: Smart Monitoring Water Quality through IoT-Enabled Sensors in RAS, at the 10th ICCSCI.",
    image: "/images/projects/aqualyze-paper.png",
  },
  {
    year: "2025",
    title: "APICTA Awards",
    distinction: "International Finalist",
    description:
      "Represented Indonesia and presented Aqualyze at the Asia Pacific ICT Alliance Awards in Kaohsiung, Taiwan, alongside 200+ teams from the Asia-Pacific region.",
    image: "/images/achievements/apicta-2025.png",
  },
  {
    year: "2023–24",
    title: "Widia Scholarship",
    distinction: "Awardee",
    description:
      "A merit-based tuition scholarship awarded for achievements in national and international non-academic competitions (2023–2024).",
    image: "/images/achievements/widia.jpeg",
  },
  {
    year: "2025",
    title: "Aqualyze — Copyright",
    distinction: "HAKI registration",
    description:
      "Copyright registered for the original computer program behind Aqualyze.",
    image: "/images/achievements/HAKI1.png",
  },
  {
    year: "2026",
    title: "CODE 6.0 by AMIKOM",
    distinction: "Top 5 Finalist",
    description:
      "Developed BAIM, a communication and learning application supporting children with Autism Spectrum Disorder (ASD).",
    image: "/images/achievements/BAIM.jpg",
  },
  {
    year: "2025–26",
    title: "Adaro Foundation Scholarship",
    distinction: "Awardee",
    description:
      "A competitive scholarship recognizing academic standing (GPA ≥ 3.00) and organizational involvement.",
    image: "/images/achievements/adaro.png",
  },
  {
    year: "2025",
    title: "INOVATALK",
    distinction: "Bronze Finalist",
    description:
      "Gelar Inovasi Harmoni Nusantara by Universitas Kristen Satya Wacana (UKSW), presenting Aqualyze.",
    image: "/images/achievements/aqualyze-inovatalk-2025.png",
  },
  {
    year: "2025",
    title: "idFest: Developer Day",
    distinction: "Finalist · 4th place",
    description:
      "Road to APICTA, presenting Aqualyze, a real-time IoT water quality monitoring system.",
    image: "/images/achievements/idfest2025.jpg",
  },
  {
    year: "2026",
    title: "BINUS Appreciation Day",
    distinction: "Second recognition",
    description:
      "Selected again for recognition of achievements and contributions as a student.",
    image: "/images/achievements/appreciationday2026.jpg",
  },
  {
    year: "2024",
    title: "BINUS Appreciation Day",
    distinction: "Certificate of Appreciation",
    description:
      "Recognized for achievements and contributions as a student.",
    image: "/images/achievements/binus-appreciation-day.jpg",
  },
  {
    year: "15+ yrs",
    title: "30+ National Taekwondo Competitions",
    distinction: "DAN 3 Black Belt · Kukkiwon",
    description:
      "Practicing since early childhood: 30+ national competitions, shaping me as an athlete, mentor, and coach.",
    image: "/images/achievements/15-years-taekwondo.jpg",
  },
];

const latestYear = (y: string) => {
  // "2025–26" counts as 2026; no year (ongoing) goes last.
  const ranges = [...y.matchAll(/((?:19|20)\d{2})(?:[–-](\d{2}))?/g)];
  if (!ranges.length) return 0;
  return Math.max(
    ...ranges.map(([, start, end]) =>
      end ? parseInt(start.slice(0, 2) + end, 10) : parseInt(start, 10),
    ),
  );
};

// Newest year first. Array.sort is stable, so the importance order above
// is preserved within the same year.
const byYear = [...ordered].sort((a, b) => latestYear(b.year) - latestYear(a.year));

// BINUS Appreciation Day 2026 is pinned to the top.
const pinned = byYear.find((x) => x.title === "BINUS Appreciation Day" && x.year === "2026");
export const achievements: Achievement[] = pinned
  ? [pinned, ...byYear.filter((x) => x !== pinned)]
  : byYear;
