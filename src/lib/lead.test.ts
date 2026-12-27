import { describe, expect, it } from "vitest";
import { leadSchema, leadWasSaved } from "./lead";

const enquiry = {
  requestType: "consultation",
  fullName: "Test Visitor",
  email: "visitor@example.com",
  country: "Canada",
  service: "Not sure yet",
  message: "Please help us plan our next software project.",
  timeline: "Just exploring",
  contactMethod: "Email",
  consent: true,
};

describe("enquiry validation", () => {
  it.each(["consultation", "proposal", "question"])(
    "accepts the supported %s request",
    (requestType) => {
      expect(leadSchema.safeParse({ ...enquiry, requestType }).success).toBe(true);
    },
  );
  it("requires privacy consent independently of analytics", () => {
    expect(leadSchema.safeParse({ ...enquiry, consent: false }).success).toBe(false);
  });
  it("rejects invalid email addresses", () => {
    expect(leadSchema.safeParse({ ...enquiry, email: "not-an-email" }).success).toBe(false);
  });
  it("requires a meaningful project description", () => {
    expect(leadSchema.safeParse({ ...enquiry, message: "Too short" }).success).toBe(false);
  });
  it("accepts enquiries without optional phone, company or budget", () => {
    expect(leadSchema.safeParse(enquiry).success).toBe(true);
  });
  it("rejects unsupported request types", () => {
    expect(leadSchema.safeParse({ ...enquiry, requestType: "meeting" }).success).toBe(false);
  });
});

describe("enquiry save confirmation", () => {
  it("counts as saved only when the server returns the saved record id", () => {
    expect(leadWasSaved({ ok: true, id: "bb83c62b-748d-4e2d-b7e0-ae5307b4dc3f" })).toBe(true);
  });
  it("is not saved when the server says ok without a record id", () => {
    expect(leadWasSaved({ ok: true })).toBe(false);
  });
  it("is not saved on an error or an empty reply", () => {
    expect(leadWasSaved({ ok: false, error: "Could not save your enquiry" })).toBe(false);
    expect(leadWasSaved({})).toBe(false);
    expect(leadWasSaved(null)).toBe(false);
  });
});
