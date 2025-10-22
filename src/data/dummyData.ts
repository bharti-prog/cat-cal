import { StudentData, ScoreData, SectionData, College } from "@/types/student";

export const dummyStudent: StudentData = {
  name: "Aman Sharma",
  phone: "+91 98765 43210",
  email: "aman.sharma@example.com",
  city: "Mumbai",
  workExperience: "1–3 yrs",
  targetColleges: ["IIM Indore", "SPJIMR", "IIM Kozhikode", "MDI", "NMIMS"],
  responseSheetLink: "https://example.com/response-sheet",
};

export const dummyScore: ScoreData = {
  raw: 112,
  scaled: 98.3,
  percentile: 95.8,
  accuracy: 84,
  attempts: 78,
  correct: 66,
  avgTime: 74,
  verdict: "Tier-1 Track",
};

export const dummySections: SectionData[] = [
  {
    name: "VARC",
    score: 38,
    accuracy: 82,
    attempts: 26,
    correct: 21,
    avgTime: 68,
    topics: [
      { name: "RC", attempts: 14, correct: 11, score: 22 },
      { name: "Para Jumbles", attempts: 6, correct: 4, score: 8 },
      { name: "Odd Sentence", attempts: 6, correct: 6, score: 8 },
    ],
    topFixes: [
      "Increase RC set 2 pacing (+2 Q)",
      "Daily Para Jumbles drill",
      "Maintain accuracy in Odd Sentence",
    ],
  },
  {
    name: "DILR",
    score: 31,
    accuracy: 78,
    attempts: 20,
    correct: 15,
    avgTime: 82,
    topics: [
      { name: "Arrangements", attempts: 8, correct: 6, score: 12 },
      { name: "Tables/Grids", attempts: 6, correct: 4, score: 8 },
      { name: "Games/Tournaments", attempts: 6, correct: 5, score: 11 },
    ],
    topFixes: [
      "Drop slow grid set",
      "Choose sets in first 3 minutes",
      "Practice tournament logic",
    ],
  },
  {
    name: "QA",
    score: 43,
    accuracy: 90,
    attempts: 32,
    correct: 30,
    avgTime: 71,
    topics: [
      { name: "Arithmetic", attempts: 14, correct: 13, score: 19 },
      { name: "Algebra", attempts: 10, correct: 9, score: 14 },
      { name: "Geometry", attempts: 8, correct: 8, score: 10 },
    ],
    topFixes: [
      "Inequalities refresher",
      "Arithmetic speed drills",
      "20-Q geometry pack",
    ],
  },
];

export const dummyColleges: College[] = [
  {
    name: "IIM Kozhikode",
    lastCutoff: 97,
    fit: "amber",
    note: "Balance QA/VARC",
    deadline: "25 Jan",
    fee: 24,
    medianCTC: 29,
    tier: "dream",
  },
  {
    name: "SPJIMR (Profile)",
    lastCutoff: 96.5,
    fit: "amber",
    note: "Profile-heavy",
    deadline: "18 Jan",
    fee: 22,
    medianCTC: 28,
    tier: "dream",
  },
  {
    name: "IIM Indore",
    lastCutoff: 95,
    fit: "green",
    deadline: "28 Jan",
    fee: 23,
    medianCTC: 26,
    tier: "target",
  },
  {
    name: "MDI Gurgaon",
    lastCutoff: 95,
    fit: "green",
    deadline: "2 Feb",
    fee: 24,
    medianCTC: 25,
    tier: "target",
  },
  {
    name: "NMIMS Mumbai",
    lastCutoff: 94.5,
    fit: "green",
    deadline: "30 Jan",
    fee: 21,
    medianCTC: 24,
    tier: "target",
  },
  {
    name: "IIM Nagpur",
    lastCutoff: 93,
    fit: "green",
    deadline: "5 Feb",
    fee: 17,
    medianCTC: 20,
    tier: "safe",
  },
  {
    name: "IMT Ghaziabad",
    lastCutoff: 92,
    fit: "green",
    deadline: "7 Feb",
    fee: 19,
    medianCTC: 20,
    tier: "safe",
  },
];
