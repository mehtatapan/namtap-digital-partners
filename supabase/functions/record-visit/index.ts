import { createClient } from "npm:@supabase/supabase-js@2";
import { limitedText } from "../_shared/body.ts";

// Sync this allowlist with published routes when adding new pages.
const pages = new Set([
  "/",
  "/services/",
  "/solutions/",
  "/industries/",
  "/technologies/",
  "/engagement-models/",
  "/about/",
  "/contact/",
  "/privacy-policy/",
  "/terms-of-use/",
  "/services/it-consulting/",
  "/services/digital-transformation/",
  "/services/software-architecture-consulting/",
  "/services/custom-software-development/",
  "/services/web-application-development/",
  "/services/application-modernization/",
  "/services/ai-integration/",
  "/services/business-process-automation/",
  "/services/cloud-consulting/",
  "/services/database-development/",
  "/services/api-development/",
  "/services/system-integration/",
  "/services/website-development/",
  "/services/technical-seo/",
  "/services/software-maintenance/",
  "/services/dedicated-development-teams/",
  "/solutions/startups/",
  "/solutions/small-businesses/",
  "/solutions/mid-market/",
  "/solutions/enterprise/",
  "/industries/gas-stations-and-convenience-stores/",
  "/industries/retail/",
  "/industries/restaurants-and-hospitality/",
  "/industries/logistics-and-transportation/",
  "/industries/healthcare/",
  "/industries/real-estate/",
  "/industries/professional-services/",
  "/technologies/dotnet/",
  "/technologies/angular/",
  "/technologies/react/",
  "/technologies/typescript/",
  "/technologies/sql-databases/",
  "/technologies/rest-apis/",
  "/technologies/ci-cd/",
  "/insights/",
  "/case-studies/"
]);
const allowed = new Set(["visit","view","seconds","generate_lead","contact_cta_click","proposal_request_click","consultation_booking_click","phone_click","email_click"]);
const origin = "https://www.namtap.com";
const headers = {
  "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type,apikey", "Cache-Control": "no-store",
};
const reply = (status: number) => new Response(null, {status,headers});
Deno.serve(async req => {
  if (req.headers.get("origin") !== origin) return reply(403);
  if (req.method === "OPTIONS") return reply(204);
  if (req.method !== "POST") return reply(405);
  const raw = await limitedText(req,512);
  if (!raw) return reply(400);
  let event: {page: string; metric: string; amount: number; consent: boolean};
  try { event = JSON.parse(raw); } catch { return reply(400); }
  if (event?.consent !== true || !pages.has(event.page) || !allowed.has(event.metric) ||
    !Number.isInteger(event.amount) || event.amount < 1 || event.amount > 60) return reply(400);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {auth:{persistSession:false}});
  const { error } = await db.rpc("add_site_count",{p_page:event.page,p_metric:event.metric,p_amount:event.amount});
  return reply(error ? 503 : 204);
});
