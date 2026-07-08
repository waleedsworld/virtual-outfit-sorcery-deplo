import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

// App owns its BrowserRouter, which reads window.location. Drive routing by
// setting the history entry before mounting.
function renderAt(path: string) {
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("App routing", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("renders the landing page at /", () => {
    renderAt("/");
    // Hero headline text lives on the home page.
    expect(screen.getAllByText(/Virtual Try On/i).length).toBeGreaterThan(0);
  });

  it("renders the NotFound page for an unknown route", async () => {
    renderAt("/this-route-does-not-exist");
    // NotFound is lazy-loaded behind Suspense, so await its content.
    expect(await screen.findByText("404")).toBeInTheDocument();
    expect(screen.getByText(/didn't fit/i)).toBeInTheDocument();
  });
});
