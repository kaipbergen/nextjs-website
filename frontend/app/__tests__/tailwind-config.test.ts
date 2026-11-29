import tailwindConfig from "../../tailwind.config";

describe("tailwind.config", () => {
  it("uses class-based dark mode so the in-app toggle (page.tsx) works", () => {
    // The homepage toggles dark mode by adding/removing a "dark" class on
    // <html> (see app/page.tsx). Without `darkMode: "class"`, Tailwind
    // defaults to the "media" strategy, which only reacts to the OS-level
    // `prefers-color-scheme` setting and ignores that class entirely -
    // making the toggle button a no-op.
    expect(tailwindConfig.darkMode).toBe("class");
  });
});
