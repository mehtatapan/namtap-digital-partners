import { ArrowRight } from "lucide-react";
import { AppLink } from "./AppLink";
import { track } from "@/lib/analytics";

export function CTASection({
  title = "Tell us what you are trying to achieve",
  text = "Book a free consultation or request a proposal. You will get a clear, plain-language recommendation on the next step, whatever the size of your project.",
  primary = { label: "Book a Free Consultation", href: "/contact/?type=consultation" },
  secondary = { label: "Request a Proposal", href: "/contact/?type=proposal" },
}: {
  title?: string; text?: string;
  primary?: { label: string; href: string }; secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="container-x my-16 md:my-24">
      <div className="relative overflow-hidden rounded-3xl bg-hero p-8 text-white shadow-elegant md:p-14">
        <div className="relative max-w-2xl">
          <h2 className="text-2xl font-bold md:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-white/85">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AppLink href={primary.href} onClick={() => track("consultation_booking_click", { label: primary.label })}
              className="btn-shine inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-foreground shadow-card hover:opacity-90">
              {primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
            {secondary && (
              <AppLink href={secondary.href} onClick={() => track("proposal_request_click", { label: secondary.label })}
                className="glass inline-flex min-h-11 items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold hover:bg-white/20">
                {secondary.label}
              </AppLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
