import { render, screen } from "@testing-library/react";
import RootLayout from "../layout";

// RootLayout renders the page's actual <html>/<body> tags, which Testing
// Library mounts inside a <div>. That nesting is only invalid because of
// how the test host wraps it - jsdom logs a hydration-nesting warning for
// it even though the component itself is correct - so that one specific
// message is swallowed below instead of failing every test in this file.
function renderLayout() {
  return render(
    <RootLayout>
      <div>child content</div>
    </RootLayout>
  );
}

describe("RootLayout", () => {
  let errorSpy: jest.SpyInstance;

  beforeEach(() => {
    errorSpy = jest.spyOn(console, "error").mockImplementation((...args) => {
      if (typeof args[0] === "string" && args[0].includes("cannot be a child of")) {
        return;
      }
      console.warn(...args);
    });
  });

  afterEach(() => {
    errorSpy.mockRestore();
  });

  it("renders the desktop nav links, login link, and child content", () => {
    renderLayout();

    expect(screen.getByRole("link", { name: "YBM" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "SAT Prep" })).toHaveAttribute("href", "/sat");
    expect(screen.getByRole("link", { name: "IELTS" })).toHaveAttribute("href", "/ielts");
    expect(screen.getByRole("link", { name: "Universities" })).toHaveAttribute(
      "href",
      "/universities"
    );
    expect(screen.getByRole("link", { name: "Community" })).toHaveAttribute("href", "/community");
    expect(screen.getAllByRole("link", { name: "Login" })[0]).toHaveAttribute("href", "/login");
    expect(screen.getByText("child content")).toBeInTheDocument();
  });

  it("renders every footer link and the current year in the copyright line", () => {
    renderLayout();

    const footerLinks: Array<[string, string]> = [
      ["SAT Preparation", "/sat"],
      ["IELTS Training", "/ielts"],
      ["University Guide", "/universities"],
      ["Forums", "/community"],
      ["Events", "/community/events"],
      ["Blog", "/blog"],
      ["Get in Touch", "/contact"],
      ["Support", "/support"],
    ];

    for (const [name, href] of footerLinks) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
    expect(
      screen.getByText(new RegExp(`${new Date().getFullYear()} YBM`))
    ).toBeInTheDocument();
  });
});
