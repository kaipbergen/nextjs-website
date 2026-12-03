import { render, screen, fireEvent } from "@testing-library/react";
import MobileNav from "../components/MobileNav";

const links = [
  { href: "/sat", label: "SAT Prep" },
  { href: "/ielts", label: "IELTS" },
];

describe("MobileNav", () => {
  it("keeps the panel closed until the menu button is clicked", () => {
    render(<MobileNav links={links} />);
    expect(screen.queryByRole("link", { name: "SAT Prep" })).not.toBeInTheDocument();
  });

  it("opens the panel with the nav links and a login link on click", () => {
    render(<MobileNav links={links} />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));

    expect(screen.getByRole("link", { name: "SAT Prep" })).toHaveAttribute("href", "/sat");
    expect(screen.getByRole("link", { name: "IELTS" })).toHaveAttribute("href", "/ielts");
    expect(screen.getByRole("link", { name: "Login" })).toHaveAttribute("href", "/login");
  });

  it("closes the panel again when the button is clicked a second time", () => {
    render(<MobileNav links={links} />);
    const button = screen.getByRole("button", { name: "Menu" });

    fireEvent.click(button);
    expect(screen.getByRole("link", { name: "SAT Prep" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.queryByRole("link", { name: "SAT Prep" })).not.toBeInTheDocument();
  });

  it("closes the panel when a nav link is clicked", () => {
    render(<MobileNav links={links} />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    fireEvent.click(screen.getByRole("link", { name: "SAT Prep" }));

    expect(screen.queryByRole("link", { name: "SAT Prep" })).not.toBeInTheDocument();
  });
});
