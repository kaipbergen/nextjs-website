// Regression test for the homepage CTA/pricing links having been raw
// <a href="..."> tags (same class of bug fixed for the footer in
// layout-basepath.test.tsx - see that file's comment for why
// __NEXT_ROUTER_BASEPATH must be set before next/link is first required,
// and why that means plain `require` in source order in its own file.
process.env.__NEXT_ROUTER_BASEPATH = "/nextjs-website";

/* eslint-disable @typescript-eslint/no-require-imports */
const { render, screen } = require("@testing-library/react");
const Home = require("../page").default;
/* eslint-enable @typescript-eslint/no-require-imports */

describe("Home page under a basePath deployment", () => {
  it("prefixes the hero, programs, pricing, and final CTA links with the configured basePath", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: "Get Started Free" })).toHaveAttribute(
      "href",
      "/nextjs-website/register"
    );
    expect(screen.getAllByRole("link", { name: "Learn More →" })[0]).toHaveAttribute(
      "href",
      "/nextjs-website/sat-prep"
    );
    expect(screen.getAllByRole("link", { name: "Get Started" })[0]).toHaveAttribute(
      "href",
      "/nextjs-website/signup"
    );
    expect(screen.getByRole("link", { name: "Start Free Trial" })).toHaveAttribute(
      "href",
      "/nextjs-website/register"
    );
  });

  it("leaves the in-page #features anchor alone", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: "Learn More" })).toHaveAttribute("href", "#features");
  });
});
