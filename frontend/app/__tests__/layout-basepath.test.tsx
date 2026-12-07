// Regression test for the footer links having been raw <a href="..."> tags.
// The site is built with a basePath (see next.config.ts) that next/link
// applies to every href automatically; a hand-written <a> never gets that
// prefix and would 404 once deployed under that subpath. next/link reads
// the basePath once, from process.env.__NEXT_ROUTER_BASEPATH, the first
// time it's required - so this file must set that env var before anything
// pulls next/link in, which means plain `require` (no hoisted `import`) in
// source order, kept out of layout.test.tsx so it can't affect those tests.
process.env.__NEXT_ROUTER_BASEPATH = "/nextjs-website";

/* eslint-disable @typescript-eslint/no-require-imports */
const { render, screen } = require("@testing-library/react");
const RootLayout = require("../layout").default;
/* eslint-enable @typescript-eslint/no-require-imports */

describe("RootLayout under a basePath deployment", () => {
  let errorSpy: jest.SpyInstance;

  beforeEach(() => {
    errorSpy = jest.spyOn(console, "error").mockImplementation((...args: unknown[]) => {
      if (typeof args[0] === "string" && args[0].includes("cannot be a child of")) {
        return;
      }
      console.warn(...args);
    });
  });

  afterEach(() => {
    errorSpy.mockRestore();
  });

  it("prefixes footer links with the configured basePath", () => {
    render(
      <RootLayout>
        <div>child content</div>
      </RootLayout>
    );

    expect(screen.getByRole("link", { name: "SAT Preparation" })).toHaveAttribute(
      "href",
      "/nextjs-website/sat"
    );
    expect(screen.getByRole("link", { name: "Get in Touch" })).toHaveAttribute(
      "href",
      "/nextjs-website/contact"
    );
  });
});
