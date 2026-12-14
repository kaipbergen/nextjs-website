// Marketing copy for the homepage, kept as data so it can be edited
// without touching the JSX in page.tsx (programs, pricing, testimonials,
// and FAQ were previously typed out as near-identical JSX blocks).

export interface Program {
  title: string;
  description: string;
  href: string;
}

// Hrefs here intentionally match `primaryNavLinks` in nav-links.ts (/sat,
// /ielts, /universities): these cards used to link to their own
// almost-but-not-quite routes (/sat-prep, /ielts-prep, /admissions), so the
// header and the homepage pointed at two different placeholder pages for the
// same destination. See home-content.test.ts for the regression check.
export const programs: Program[] = [
  {
    title: "SAT Preparation",
    description:
      "Comprehensive SAT prep program with practice tests, video lessons, and personalized study plans.",
    href: "/sat",
  },
  {
    title: "IELTS Training",
    description:
      "Expert-led IELTS preparation covering all sections with mock tests and speaking practice.",
    href: "/ielts",
  },
  {
    title: "University Admissions",
    description:
      "End-to-end support for university applications, including essay reviews and interview prep.",
    href: "/universities",
  },
];

export interface PricingPlan {
  name: string;
  price: number;
  features: string[];
  highlighted?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Basic",
    price: 99,
    features: ["Access to study materials", "Practice tests", "Basic support"],
  },
  {
    name: "Premium",
    price: 199,
    features: ["All Basic features", "1-on-1 tutoring", "Priority support"],
    highlighted: true,
  },
  {
    name: "Elite",
    price: 299,
    features: ["All Premium features", "Personalized study plan", "24/7 support"],
  },
];

export interface Testimonial {
  name: string;
  achievement: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    achievement: "SAT Score: 1550",
    quote:
      "The SAT prep program was instrumental in helping me achieve my target score. The personalized study plan and practice tests made all the difference.",
  },
  {
    name: "Michael Chen",
    achievement: "IELTS Band: 8.0",
    quote:
      "The IELTS training program provided comprehensive coverage of all sections. The speaking practice sessions were particularly helpful.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "How long does the SAT preparation program take?",
    answer:
      "Our SAT program typically runs for 12 weeks, but the duration can be adjusted based on your target test date and current preparation level.",
  },
  {
    question: "What is included in the IELTS training program?",
    answer:
      "Our IELTS program includes comprehensive coverage of all four sections (Reading, Writing, Listening, Speaking), practice tests, and one-on-one speaking sessions.",
  },
  {
    question: "Can I switch between different programs?",
    answer:
      "Yes, you can switch between programs or upgrade your plan at any time. Contact our support team for assistance with plan changes.",
  },
];
