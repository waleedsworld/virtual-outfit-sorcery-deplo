import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Ensure the DOM is reset between tests.
afterEach(() => {
  cleanup();
});

// jsdom does not implement matchMedia; several UI hooks (e.g. use-mobile,
// next-themes) rely on it, so provide a minimal stub.
if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

// jsdom lacks scrollIntoView, used by the try-on flow.
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn();
}

// jsdom lacks URL.createObjectURL, used by the try-on service for blob results.
if (!URL.createObjectURL) {
  (URL as { createObjectURL: (obj: unknown) => string }).createObjectURL = vi.fn(
    () => "blob:mock-url"
  );
}
