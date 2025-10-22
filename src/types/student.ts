export interface StudentData {
  name: string;
  phone: string;
  email: string;
  city?: string;
  workExperience?: string;
  targetColleges?: string[];
  responseSheetLink: string;
}

export interface ScoreData {
  raw: number;
  scaled: number;
  percentile: number;
  accuracy: number;
  attempts: number;
  correct: number;
  avgTime: number;
  verdict: string;
}

export interface TopicBreakdown {
  name: string;
  attempts: number;
  correct: number;
  score: number;
}

export interface SectionData {
  name: string;
  score: number;
  accuracy: number;
  attempts: number;
  correct: number;
  avgTime: number;
  topics: TopicBreakdown[];
  topFixes: string[];
}

export interface College {
  name: string;
  lastCutoff: number;
  fit: "green" | "amber" | "red";
  note?: string;
  deadline: string;
  fee: number;
  medianCTC: number;
  tier: "dream" | "target" | "safe";
}

export interface WhatIfScenario {
  accuracyBoost: number;
  attemptsBoost: number;
  estimatedPercentile: number;
}
