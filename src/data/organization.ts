export type Org = {
  period: string;
  name: string;
  role: string;
  description: string;
  image: string;
};

export const organizations: Org[] = [
  {
    period: "2024 — Present",
    name: "BINUS Taekwondo",
    role: "Founder & Coach",
    description:
      "Built the student club from zero: recruiting members, leading training, and managing activities. Two of our athletes took 2nd place at PANGDAM IV Diponegoro Cup 2025.",
    image: "/images/organization/binus-taekwondo.jpg",
  },
  {
    period: "2024 — 2026",
    name: "BINUS Basketball",
    role: "Relation & Finance",
    description:
      "Managed budgeting, fee collection, and expense tracking, and served on the booth committee for IDEX BINUS 2024.",
    image: "/images/organization/binus-basketball.jpg",
  },
  {
    period: "2020 — 2022",
    name: "TV Komunitas Regina Pacis",
    role: "Videographer & Editor",
    description:
      "Captured and edited stories for school events, from live-streamed ceremonies to content for the 70th anniversary of Binaraya Ursuline.",
    image: "/images/organization/tvkom.jpg",
  },
  {
    period: "Since 2010",
    name: "Head Heart Hope Taekwondo",
    role: "Assistant Coach",
    description:
      "A dojang my father founded in 2010, where I have trained since age five. Today I help train and mentor the next generation of athletes.",
    image: "/images/organization/head-heart-hope.png",
  },
];
