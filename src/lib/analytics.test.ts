import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { initAnalytics, setAnalyticsConsent, track } from "./analytics";
import { getAttribution } from "./attribution";
import { pages } from "@/content/pages";
import { readFileSync } from "node:fs";

vi.mock("./consent", async importOriginal => ({
  ...await importOriginal<typeof import("./consent")>(),
  production: () => true,
}));
const send = vi.fn(async (_url: string, _init: RequestInit) => ({}));
const events = () => send.mock.calls.map(c => JSON.parse(String(c[1].body)));
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("fetch",send);
  history.replaceState({}, "", "/?utm_medium=email&utm_source=test%40example.com");
  localStorage.clear();
  sessionStorage.clear();
  send.mockClear();
});
afterEach(() => {
  setAnalyticsConsent("denied");
  vi.unstubAllGlobals();
  vi.useRealTimers();
});
it("never stores attribution or counts views without consent", () => {
  initAnalytics();
  track("generate_lead");
  expect(events()).toHaveLength(0);
  expect(sessionStorage.length).toBe(0);
  expect(getAttribution()).toEqual({});
});
it("counts once per page, omits private paths and clears on withdrawal", () => {
  setAnalyticsConsent("granted");
  initAnalytics();
  expect(getAttribution()).toEqual({landing_page:"/",utm_medium:"email"});
  history.replaceState({},"","/contact/?email=private");
  initAnalytics();
  track("generate_lead", { email: "private" });
  history.replaceState({},"","/admin/");
  initAnalytics();
  track("phone_click");
  expect(events().map(e => e.metric)).toEqual(["visit","view","view","generate_lead"]);
  expect(JSON.stringify(events())).not.toMatch(/private|admin|@|\?/);
  setAnalyticsConsent("denied");
  expect(sessionStorage.length).toBe(0);
  history.replaceState({},"","/");
  initAnalytics();
  vi.advanceTimersByTime(60000);
  expect(events()).toHaveLength(4);
});
it("keeps the server allowlist in sync with published pages", () => {
  const source = readFileSync("supabase/functions/record-visit/index.ts","utf8");
  const allowed = JSON.parse(source.match(/const pages = new Set\((\[[\s\S]*?\])\);/)![1]);
  expect(allowed.sort()).toEqual(pages.filter(p => p.kind !== "private").map(p => p.path).sort());
});

it("counts foreground seconds only and stops immediately when consent is withdrawn", () => {
  const visibility = vi.spyOn(document,"visibilityState","get").mockReturnValue("visible");
  try {
    setAnalyticsConsent("granted");
    vi.advanceTimersByTime(12000);
    visibility.mockReturnValue("hidden");
    document.dispatchEvent(new Event("visibilitychange"));
    vi.advanceTimersByTime(60000);
    expect(events().filter(e => e.metric === "seconds").map(e => e.amount)).toEqual([12]);
    visibility.mockReturnValue("visible");
    document.dispatchEvent(new Event("visibilitychange"));
    setAnalyticsConsent("denied");
    vi.advanceTimersByTime(60000);
    expect(events()).toHaveLength(3);
  } finally { visibility.mockRestore(); }
});
