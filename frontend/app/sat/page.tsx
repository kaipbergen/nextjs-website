import type { Metadata } from "next";
import Link from "next/link";
import { curriculum, included, satFaqs } from "./sat-content";

export const metadata: Metadata = {
  title: "SAT Preparation | YBM",
  description:
    "Comprehensive SAT prep program with practice tests, video lessons, and personalized study plans.",
};

export default function SatPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 dark:from-blue-900 to-white dark:to-gray-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-black dark:text-white">
              SAT Preparation
            </h1>
            <p className="text-xl text-slate-800 dark:text-slate-300 mb-8">
              Comprehensive SAT prep with practice tests, video lessons, and a
              personalized study plan built around your target score.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Get Started Free
              </Link>
              <a
                href="#curriculum"
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 rounded-full text-slate-700 bg-white hover:bg-slate-50 transition-colors"
              >
                See the Curriculum
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-black dark:text-white">
            What You&apos;ll Study
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {curriculum.map((section) => (
              <div
                key={section.title}
                className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">
                  {section.title}
                </h3>
                <p className="text-gray-600 dark:text-slate-300">{section.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-black dark:text-white">
            What&apos;s Included
          </h2>
          <ul className="max-w-2xl mx-auto space-y-4">
            {included.map((item) => (
              <li key={item} className="flex items-center text-black dark:text-white">
                <svg
                  className="w-5 h-5 text-green-500 mr-3 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-black dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {satFaqs.map((faq) => (
              <div key={faq.question} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">
                  {faq.question}
                </h3>
                <p className="text-slate-600 dark:text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to Boost Your SAT Score?</h2>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full text-blue-600 bg-white hover:bg-gray-100 transition-colors"
          >
            Start Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
}
