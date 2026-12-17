import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../page";

describe("Home page", () => {
  it("renders the hero heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", {
        name: /your gateway to global education success/i,
      })
    ).toBeInTheDocument();
  });

  it("sends every signup-flavored CTA to the same route", () => {
    // Regression test: the hero and final CTA used to link to /register
    // while the pricing cards linked to /signup - two different placeholder
    // routes for what is the same "start signing up" action.
    render(<Home />);
    const ctaNames = ["Get Started Free", "Start Free Trial"];
    for (const name of ctaNames) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", "/signup");
    }
    for (const link of screen.getAllByRole("link", { name: "Get Started" })) {
      expect(link).toHaveAttribute("href", "/signup");
    }
  });

  it("closes the demo video modal on Escape, on backdrop click, but not on a click inside it", () => {
    render(<Home />);

    fireEvent.click(screen.getByRole("button", { name: /watch demo/i }));
    fireEvent.click(screen.getByRole("dialog", { name: "Demo Video" }));
    expect(screen.getByRole("dialog", { name: "Demo Video" })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Demo Video" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /watch demo/i }));
    const backdrop = screen.getByRole("dialog", { name: "Demo Video" }).parentElement as HTMLElement;
    fireEvent.click(backdrop);
    expect(screen.queryByRole("dialog", { name: "Demo Video" })).not.toBeInTheDocument();
  });

  it("moves focus into the demo modal on open and back to the trigger button on close", () => {
    // Regression test: the modal previously left focus wherever it was
    // (on the "Watch Demo" button) instead of moving it into the dialog,
    // and never returned it anywhere on close - a keyboard user closing
    // the modal would lose their place on the page.
    render(<Home />);

    const trigger = screen.getByRole("button", { name: /watch demo/i });
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Demo Video" })).toHaveFocus();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(trigger).toHaveFocus();
  });

  it("does not render stray markdown code-fence artifacts", () => {
    const { container } = render(<Home />);
    expect(container.textContent).not.toMatch(/```/);
  });

  it("keeps the scroll progress bar at a valid width when the page isn't scrollable", () => {
    const originalInnerHeight = window.innerHeight;
    const originalScrollHeight = Object.getOwnPropertyDescriptor(
      document.documentElement,
      "scrollHeight"
    );

    // A page exactly as tall as the viewport has no scroll range, so
    // totalScroll (scrollHeight - innerHeight) is 0. Without a guard this
    // divides by zero, and the resulting "width: NaN%" is an invalid CSS
    // value that the DOM silently drops - leaving the bar with no width
    // style at all instead of a sane "0%".
    Object.defineProperty(window, "innerHeight", { value: 600, configurable: true });
    Object.defineProperty(document.documentElement, "scrollHeight", {
      value: 600,
      configurable: true,
    });

    const { container } = render(<Home />);
    fireEvent.scroll(window);

    const progressBar = container.querySelector<HTMLElement>(".bg-blue-600.h-1");
    expect(progressBar?.style.width).toBe("0%");

    Object.defineProperty(window, "innerHeight", {
      value: originalInnerHeight,
      configurable: true,
    });
    if (originalScrollHeight) {
      Object.defineProperty(document.documentElement, "scrollHeight", originalScrollHeight);
    }
  });

  it("toggles the dark class on <html> when the dark mode button is clicked", () => {
    document.documentElement.classList.remove("dark");
    render(<Home />);

    const toggle = screen.getByRole("button", { name: "Switch to dark mode" });
    expect(document.documentElement).not.toHaveClass("dark");

    fireEvent.click(toggle);
    expect(document.documentElement).toHaveClass("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(document.documentElement).not.toHaveClass("dark");
  });
});
