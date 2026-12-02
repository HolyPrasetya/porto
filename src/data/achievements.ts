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
    title: "ICORIS 2026",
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
    year: "2025–26",
    title: "Adaro Foundation Scholarship",
    distinction: "Awardee",
    description:
      "Selected for recognition and support for academic achievements and active involvement in student development.",
    image: "/images/achievements/adaro.png",
  },
  {
    year: "2023–24",
    title: "Widia Scholarship",
    distinction: "Awardee",
    description:
      "My first scholarship at BINUS, awarded for the 2023–2024 academic year.",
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
    year: "2025",
    title: "POMPROV Taekwondo U-74kg",
    distinction: "Runner-Up",
    description:
      "Represented BINUS University Semarang at the provincial student sports week.",
    image: "/images/achievements/pomprov.jpg",
  },
  {
    year: "15+ yrs",
    title: "A Taekwondo journey",
    distinction: "DAN 3 Black Belt · Kukkiwon",
    description:
      "Practicing since early childhood: 30+ national competitions, shaping me as an athlete, mentor, and coach.",
    image: "/images/achievements/15-years-taekwondo.jpg",
  },
];

const latestYear = (y: string) => {
  const m = y.match(/(?:19|20)\d{2}(?:[–-](\d{2}))?/g);
  if (!m) return 0; // ongoing / no specific year goes last
  return Math.max(...m.map((x) => parseInt(x.slice(0, 4), 10)));
};

// Newest year first. Array.sort is stable, so the importance order above
// is preserved within the same year.
const byYear = [...ordered].sort((a, b) => latestYear(b.year) - latestYear(a.year));

// BINUS Appreciation Day 2026 is pinned to the top.
const pinned = byYear.find((x) => x.title === "BINUS Appreciation Day" && x.year === "2026");
export const achievements: Achievement[] = pinned
  ? [pinned, ...byYear.filter((x) => x !== pinned)]
  : byYear;
