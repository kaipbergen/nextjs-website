import { render, screen } from "@testing-library/react";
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

  it("does not render stray markdown code-fence artifacts", () => {
    const { container } = render(<Home />);
    expect(container.textContent).not.toMatch(/```/);
  });
});
