import { describe, it, expect } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MetaTags } from "./MetaTags";

function renderMeta(props: Parameters<typeof MetaTags>[0]) {
  return render(
    <HelmetProvider>
      <MetaTags {...props} />
    </HelmetProvider>
  );
}

describe("MetaTags", () => {
  it("sets the document title with the VirtualFit suffix", async () => {
    renderMeta({ title: "Home", description: "desc" });
    await waitFor(() => {
      expect(document.title).toBe("Home | VirtualFit");
    });
  });

  it("writes the meta description tag", async () => {
    renderMeta({ title: "Home", description: "A great try-on page" });
    await waitFor(() => {
      const meta = document.head.querySelector('meta[name="description"]');
      expect(meta).not.toBeNull();
      expect(meta?.getAttribute("content")).toBe("A great try-on page");
    });
  });

  it("emits Open Graph title and description tags", async () => {
    renderMeta({ title: "Try On", description: "og desc" });
    await waitFor(() => {
      const ogTitle = document.head.querySelector('meta[property="og:title"]');
      const ogDesc = document.head.querySelector('meta[property="og:description"]');
      expect(ogTitle?.getAttribute("content")).toBe("Try On | VirtualFit");
      expect(ogDesc?.getAttribute("content")).toBe("og desc");
    });
  });

  it("adds a canonical link when a canonicalUrl is supplied", async () => {
    renderMeta({
      title: "Home",
      description: "desc",
      canonicalUrl: "https://virtualfit.ai",
    });
    await waitFor(() => {
      const canonical = document.head.querySelector('link[rel="canonical"]');
      expect(canonical?.getAttribute("href")).toBe("https://virtualfit.ai");
    });
  });
});
