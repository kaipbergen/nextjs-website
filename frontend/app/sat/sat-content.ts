import type { FaqItem } from "../home-content";

// Content for the /sat page - the first of the nav/footer/CTA routes to get
// a real page instead of a 404 (see DEVLOG.md). Kept as data, same pattern
// as home-content.ts, so the page itself stays declarative.

export interface CurriculumSection {
  title: string;
  description: string;
}

export const curriculum: CurriculumSection[] = [
  {
    title: "Reading & Writing",
    description:
      "Close-reading strategies, grammar drills, and timed passages modeled on the official test format.",
  },
  {
    title: "Math",
    description:
      "Algebra, problem solving, and data analysis, with dedicated calculator and no-calculator practice.",
  },
  {
    title: "Full-Length Practice Tests",
    description:
      "Timed practice tests scored against the official curve, with a detailed section-by-section breakdown.",
  },
];

export const included: string[] = [
  "12 weeks of structured lessons",
  "Weekly full-length practice tests with score reports",
  "1-on-1 tutor feedback on weak areas",
  "Printable study guides and flashcards",
];

export const satFaqs: FaqItem[] = [
  {
    question: "How long does the SAT program take?",
    answer:
      "The program typically runs 12 weeks, but the pace adjusts to your target test date and starting score.",
  },
  {
    question: "Do I need any materials before I start?",
    answer:
      "No - every practice test, study guide, and video lesson is included from the moment you sign up.",
  },
  {
    question: "Can I switch to a different program later?",
    answer:
      "Yes. You can move between SAT, IELTS, and university admissions tracks at any time after signing up.",
  },
];
