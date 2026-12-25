import { describe, expect, it } from "vitest";
import { leadSchema } from "./lead";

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
