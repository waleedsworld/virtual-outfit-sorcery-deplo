import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UploadArea from "./UploadArea";

function getFileInput(container: HTMLElement) {
  const input = container.querySelector('input[type="file"]');
  if (!input) throw new Error("file input not found");
  return input as HTMLInputElement;
}

describe("UploadArea", () => {
  it("renders the provided label and helper text", () => {
    render(<UploadArea onFileSelected={vi.fn()} label="Upload your photo" />);
    expect(screen.getByText("Upload your photo")).toBeInTheDocument();
    // Helper hint invites the user to drag & drop or browse.
    expect(screen.getByText(/browse/i)).toBeInTheDocument();
  });

  it("calls onFileSelected with a valid image file", async () => {
    const onFileSelected = vi.fn();
    const { container } = render(<UploadArea onFileSelected={onFileSelected} />);
    const file = new File(["bytes"], "photo.png", { type: "image/png" });

    await userEvent.upload(getFileInput(container), file);

    expect(onFileSelected).toHaveBeenCalledTimes(1);
    expect(onFileSelected).toHaveBeenCalledWith(file);
  });

  it("rejects a non-image file and shows an error without calling back", async () => {
    const onFileSelected = vi.fn();
    const { container } = render(<UploadArea onFileSelected={onFileSelected} />);
    const file = new File(["text"], "notes.txt", { type: "text/plain" });

    // applyAccept:false bypasses the input's accept="image/*" filter so the
    // component's own validation is exercised.
    await userEvent.upload(getFileInput(container), file, { applyAccept: false });

    expect(await screen.findByText(/Please upload an image file/i)).toBeInTheDocument();
    expect(onFileSelected).not.toHaveBeenCalled();
  });

  it("rejects an image larger than the max size", async () => {
    const onFileSelected = vi.fn();
    const { container } = render(
      <UploadArea onFileSelected={onFileSelected} maxSize={1} />
    );
    // 2MB image file, over the 1MB limit.
    const big = new File([new Uint8Array(2 * 1024 * 1024)], "big.png", {
      type: "image/png",
    });

    await userEvent.upload(getFileInput(container), big);

    expect(await screen.findByText(/less than 1MB/i)).toBeInTheDocument();
    expect(onFileSelected).not.toHaveBeenCalled();
  });

  it("renders an initial preview image when provided", () => {
    render(
      <UploadArea onFileSelected={vi.fn()} initialPreview="https://cdn/pre.png" />
    );
    const img = screen.getByAltText(/Preview/i) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain("https://cdn/pre.png");
  });

  it("shows a preview after a valid upload", async () => {
    const { container } = render(<UploadArea onFileSelected={vi.fn()} />);
    const file = new File(["bytes"], "photo.png", { type: "image/png" });

    await userEvent.upload(getFileInput(container), file);

    await waitFor(() => {
      expect(screen.getByAltText(/Preview/i)).toBeInTheDocument();
    });
  });
});
