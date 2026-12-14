import { programs, pricingPlans, testimonials, faqs } from "../home-content";
import { primaryNavLinks } from "../nav-links";

// page.tsx renders these arrays directly (programs, pricing cards,
// testimonials, FAQ) without any fallback for missing fields, so a bad
// edit here (an empty list, a plan with no features) would silently
// break the homepage rather than fail loudly at compile time.
describe("home-content data", () => {
  it("has a non-empty entry for every section", () => {
    expect(programs.length).toBeGreaterThan(0);
    expect(pricingPlans.length).toBeGreaterThan(0);
    expect(testimonials.length).toBeGreaterThan(0);
    expect(faqs.length).toBeGreaterThan(0);
  });

  it("gives every pricing plan at least one feature and a positive price", () => {
    for (const plan of pricingPlans) {
      expect(plan.price).toBeGreaterThan(0);
      expect(plan.features.length).toBeGreaterThan(0);
    }
  });

  it("highlights exactly one pricing plan", () => {
    const highlighted = pricingPlans.filter((plan) => plan.highlighted);
    expect(highlighted).toHaveLength(1);
  });

  it("links each program at the same route the header nav uses for it, not a separate placeholder", () => {
    // Regression test: these used to be /sat-prep, /ielts-prep, /admissions -
    // distinct, equally-nonexistent routes from the header's /sat, /ielts,
    // /universities, so clicking "Learn More" on the homepage and the header
    // nav link for the same topic landed on two different dead pages.
    const navHrefs = primaryNavLinks.map((link) => link.href);
    for (const program of programs) {
      expect(navHrefs).toContain(program.href);
    }
  });
});
