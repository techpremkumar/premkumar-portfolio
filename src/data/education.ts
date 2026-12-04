export interface EducationEntry {
  level: string;
  institution: string;
  programme: string;
  period: string;
  result: string;
  resultLabel: string;
  location: string;
  logo: string;
  note?: string;
}

export const education: EducationEntry[] = [
  {
    level: "Undergraduate",
    institution: "Panimalar Engineering College",
    programme: "B.Tech — Artificial Intelligence and Data Science",
    period: "2022 — 2026",
    result: "8.21 / 10",
    resultLabel: "CGPA",
    location: "Chennai, Tamil Nadu",
    logo: "/images/pec-logo.jpeg",
    note: "Coursework across data structures, machine learning, databases and software engineering.",
  },
  {
    level: "Higher Secondary",
    institution: "Guru Gnana Sambandar Mission Matriculation Higher Secondary School",
    programme: "HSC",
    period: "2021 — 2022",
    result: "83%",
    resultLabel: "Percentage",
    location: "Mayiladuthurai, Tamil Nadu",
    logo: "/images/ggsmm-logo.jpeg",
  },
  {
    level: "Secondary",
    institution: "Guru Gnana Sambandar Mission Matriculation Higher Secondary School",
    programme: "SSLC",
    period: "2019 — 2020",
    result: "79.60%",
    resultLabel: "Percentage",
    location: "Mayiladuthurai, Tamil Nadu",
    logo: "/images/ggsmm-logo.jpeg",
  },
];
