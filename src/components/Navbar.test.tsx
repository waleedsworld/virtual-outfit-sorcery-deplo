import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";

function renderNavbar(initialPath = "/") {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Navbar />
    </MemoryRouter>
  );
}

describe("Navbar", () => {
  it("renders the primary navigation links", () => {
    renderNavbar();
    // Links appear in both desktop and mobile menus, so use getAllByText.
    expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Try On").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Islamic Try On").length).toBeGreaterThan(0);
  });

  it("points the Try On link at the /try-on route", () => {
    renderNavbar();
    const links = screen.getAllByRole("link", { name: "Try On" });
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => {
      expect(link).toHaveAttribute("href", "/try-on");
    });
  });
});
