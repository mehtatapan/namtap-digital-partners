import { describe, expect, it } from "vitest";
import { canOpenEnquiries, cleanSearch, csvCell, formatDateTime, leadsToCsv, type Lead } from "./leads";

describe("staff permissions", () => {
  it("lets admin and sales staff open enquiries", () => {
    expect(canOpenEnquiries(["admin"])).toBe(true);
    expect(canOpenEnquiries(["sales"])).toBe(true);
  });
  it("keeps editors and people without a role out", () => {
    expect(canOpenEnquiries(["editor"])).toBe(false);
    expect(canOpenEnquiries([])).toBe(false);
  });
});

describe("enquiry export", () => {
  it("neutralises text a spreadsheet would run as a formula", () => {
    expect(csvCell("=HYPERLINK(\"http://evil\")")).toBe("\"'=HYPERLINK(\"\"http://evil\"\")\"");
    expect(csvCell("+1 905 325 6696")).toBe("'+1 905 325 6696");
    expect(csvCell("@cmd")).toBe("'@cmd");
  });
  it("quotes commas, quotes and line breaks and leaves empty values blank", () => {
    expect(csvCell("Acme, Inc.")).toBe('"Acme, Inc."');
    expect(csvCell("line one\nline two")).toBe('"line one\nline two"');
    expect(csvCell(null)).toBe("");
  });
  it("writes one header row and one row per enquiry", () => {
    const lead = { created_at: "2026-12-27T10:00:00Z", status: "new", request_type: "proposal", full_name: "Test Visitor", email: "visitor@example.com", message: "Hello, world" } as Lead;
    const lines = leadsToCsv([lead]).trim().split("\r\n");
    expect(lines).toHaveLength(2);
    expect(lines[0].startsWith("Received (UTC),Status,Request,Name,Email")).toBe(true);
    expect(lines[1]).toContain('New,Proposal,Test Visitor,visitor@example.com');
    expect(lines[1]).toContain('"Hello, world"');
  });
});

describe("enquiry search", () => {
  it("removes filter syntax and wildcards from search text", () => {
    expect(cleanSearch("  acme),email.eq.x%  ")).toBe("acme email.eq.x");
  });
});

describe("reporting time", () => {
  it("shows times in the Toronto timezone by default", () => {
    expect(formatDateTime("2026-12-27T03:30:00Z")).toContain("Dec 26, 2026");
  });
});
