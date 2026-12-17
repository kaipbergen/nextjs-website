import { render, screen } from "@testing-library/react";
import SatPage from "../sat/page";
import { curriculum, satFaqs } from "../sat/sat-content";

describe("SAT page", () => {
  it("renders the hero heading", () => {
    render(<SatPage />);
    expect(screen.getByRole("heading", { name: "SAT Preparation", level: 1 })).toBeInTheDocument();
  });

  it("renders every curriculum section", () => {
    render(<SatPage />);
    for (const section of curriculum) {
      expect(screen.getByRole("heading", { name: section.title })).toBeInTheDocument();
    }
  });

  it("renders every FAQ entry", () => {
    render(<SatPage />);
    for (const faq of satFaqs) {
      expect(screen.getByRole("heading", { name: faq.question })).toBeInTheDocument();
    }
  });

  it("sends both CTAs to /signup, the site's canonical signup route", () => {
    render(<SatPage />);
    for (const link of screen.getAllByRole("link", { name: /get started free|start free trial/i })) {
      expect(link).toHaveAttribute("href", "/signup");
    }
  });
});
