import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { processImages } from "./tryOnService";

// The service surfaces user feedback through sonner toasts; stub them so the
// tests focus on the request/response handling logic.
vi.mock("sonner", () => ({
  toast: {
    loading: vi.fn(),
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const API_URL = "https://tryon.techrealm.pk/process-image";

function makeImageFile(name = "me.png") {
  return new File(["dummy-bytes"], name, { type: "image/png" });
}

describe("processImages", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("posts base64 human image + garment url and returns a blob object URL on success", async () => {
    const imageBlob = new Blob(["img"], { type: "image/png" });
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(imageBlob, {
        status: 200,
        headers: { "content-type": "image/png" },
      })
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await processImages(makeImageFile(), "https://cdn/garment.png");

    expect(result.success).toBe(true);
    expect(result.resultImage).toBe("blob:mock-url");

    // Verify request shape.
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(API_URL);
    expect(init.method).toBe("POST");
    const body = JSON.parse(init.body as string);
    expect(body).toHaveProperty("human_image");
    expect(body.human_image).not.toContain("data:"); // prefix stripped
    expect(body.garment_image).toBe("https://cdn/garment.png");
  });

  it("returns an error result when the API responds non-OK with JSON error", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ error: "bad garment" }), {
        status: 400,
        headers: { "content-type": "application/json" },
      })
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await processImages(makeImageFile(), "https://cdn/garment.png");

    expect(result.success).toBe(false);
    expect(result.resultImage).toBe("");
    expect(result.error).toBe("bad garment");
  });

  it("flags an unexpected (non-image) successful response as failure", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response("<html>not an image</html>", {
        status: 200,
        headers: { "content-type": "text/html" },
      })
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await processImages(makeImageFile(), "https://cdn/garment.png");

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Unexpected response format/i);
  });

  it("handles network/fetch rejection gracefully", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error("network down"));
    vi.stubGlobal("fetch", fetchMock);

    const result = await processImages(makeImageFile(), "https://cdn/garment.png");

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/unexpected error/i);
    expect(result.rawError).toBeInstanceOf(Error);
  });
});
