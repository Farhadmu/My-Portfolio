import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Guestbook } from "../Guestbook";

vi.mock("@/functions/public-actions", () => ({
  submitGuestbookEntryFn: vi.fn().mockResolvedValue({ ok: true, persistedTo: "client-fallback" }),
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("Guestbook component", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders guestbook wall and allows opening the sign modal", async () => {
    render(<Guestbook />);

    expect(screen.getByRole("heading", { name: /Engineers & Recruiters Guestbook/i })).toBeInTheDocument();
    const signButton = screen.getByRole("button", { name: /Sign Guestbook/i });
    fireEvent.click(signButton);

    expect(await screen.findByText(/Sign Farhad's Guestbook/i)).toBeInTheDocument();
  });

  it("submits a valid guestbook entry and displays it", async () => {
    render(<Guestbook />);
    fireEvent.click(screen.getByRole("button", { name: /Sign Guestbook/i }));

    const nameInput = await screen.findByPlaceholderText(/e\.g\. Alex Morgan/i);
    const msgInput = screen.getByPlaceholderText(/Write your note or recommendation here/i);

    fireEvent.change(nameInput, { target: { value: "Jane Recruiter" } });
    fireEvent.change(msgInput, { target: { value: "Clean architecture and great execution!" } });

    const submitBtn = screen.getByRole("button", { name: /Post Message/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText("Jane Recruiter")).toBeInTheDocument();
    });
  });
});
