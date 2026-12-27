import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AdminApp } from "./AdminApp";

const mocks = vi.hoisted(() => ({
  session: null as unknown,
  updateUser: vi.fn(),
  resetPasswordForEmail: vi.fn(),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  auth: {
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: vi.fn() } } }),
    getSession: () => Promise.resolve({ data: { session: mocks.session } }),
    updateUser: mocks.updateUser,
    resetPasswordForEmail: mocks.resetPasswordForEmail,
  },
  from: () => ({ select: () => ({ eq: () => Promise.resolve({ data: [], error: null }) }) }),
} }));
vi.mock("./Workspace", () => ({ Workspace: () => <div>Staff workspace</div> }));

function openReset() {
  render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}><AdminApp resetPassword /></QueryClientProvider>);
}
beforeEach(() => {
  mocks.session = { user: { id: "test-user", email: "test@example.com" } };
  mocks.updateUser.mockReset().mockResolvedValue({ error: null });
  mocks.resetPasswordForEmail.mockReset().mockResolvedValue({ error: null });
});
afterEach(cleanup);

describe("password recovery", () => {
  it("shows the reset form even after the token fragment has been cleared and without staff roles", async () => {
    openReset();
    expect(await screen.findByLabelText("New password")).toBeVisible();
  });
  it("saves only the matching new password, without requiring a current password", async () => {
    openReset();
    fireEvent.change(await screen.findByLabelText("New password"), { target: { value: "Long-password-123" } });
    fireEvent.change(screen.getByLabelText("Repeat new password"), { target: { value: "Long-password-123" } });
    fireEvent.click(screen.getByRole("button", { name: "Save password" }));
    await waitFor(() => expect(mocks.updateUser).toHaveBeenCalledWith({ password: "Long-password-123" }));
    expect(await screen.findByRole("status")).toHaveTextContent("Your new password has been saved.");
  });
  it("does not save mismatched passwords", async () => {
    openReset();
    fireEvent.change(await screen.findByLabelText("New password"), { target: { value: "Long-password-123" } });
    fireEvent.change(screen.getByLabelText("Repeat new password"), { target: { value: "Another-password-123" } });
    fireEvent.click(screen.getByRole("button", { name: "Save password" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("The two passwords do not match.");
    expect(mocks.updateUser).not.toHaveBeenCalled();
  });
  it("does not show success when the password service rejects the change", async () => {
    mocks.updateUser.mockResolvedValue({ error: { message: "expired" } });
    openReset();
    fireEvent.change(await screen.findByLabelText("New password"), { target: { value: "Long-password-123" } });
    fireEvent.change(screen.getByLabelText("Repeat new password"), { target: { value: "Long-password-123" } });
    fireEvent.click(screen.getByRole("button", { name: "Save password" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("The password could not be changed.");
    expect(screen.queryByText("Your new password has been saved.")).toBeNull();
  });
  it("lets an expired-link visitor request a fresh link to the dedicated reset page", async () => {
    mocks.session = null;
    openReset();
    expect(await screen.findByRole("alert")).toHaveTextContent("This reset link is invalid or has expired.");
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "test@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Send reset link" }));
    await waitFor(() => expect(mocks.resetPasswordForEmail).toHaveBeenCalledWith("test@example.com", { redirectTo: `${window.location.origin}/reset-password/` }));
  });
  it.each([
    ["sending limit", { code: "over_email_send_rate_limit", status: 429 }],
    ["email delivery", { status: 500 }],
    ["network rejection", null],
  ])("does not report an email sent after %s and allows another attempt", async (_, error) => {
    mocks.session = null;
    if (error) mocks.resetPasswordForEmail.mockResolvedValueOnce({ error });
    else mocks.resetPasswordForEmail.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    openReset();
    fireEvent.change(await screen.findByLabelText("Email"), { target: { value: "test@example.com" } });
    const button = screen.getByRole("button", { name: "Send reset link" });
    fireEvent.click(button);
    await waitFor(() => expect(mocks.resetPasswordForEmail).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(button).toBeEnabled());
    expect(screen.queryByRole("status")).toBeNull();
    mocks.resetPasswordForEmail.mockResolvedValue({ error: null });
    fireEvent.click(button);
    expect(await screen.findByRole("status")).toBeVisible();
    expect(mocks.resetPasswordForEmail).toHaveBeenCalledTimes(2);
  });
});