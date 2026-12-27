import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Prose } from "@/components/site/Cards";
import { AppLink } from "@/components/site/AppLink";
import { site } from "@/config/site";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({ head: () => headFor("/privacy-policy/"), component: Page });

function Page() {
  return (
    <>
      <PageHero path="/privacy-policy/" title="Privacy Policy" intro="Last updated 27 December 2026." />
      <section className="container-x py-12 md:py-16">
        <Prose>
          <p>{site.legalName} ("Namtap", "we") respects your privacy. This policy explains what personal information this website collects, why, and what choices you have.</p>
          <h2>Information we collect</h2>
          <ul>
            <li><strong>Enquiry details you send us:</strong> your name, email address, and, if you provide them, phone number, company, company size, country, the service you are interested in, your project description, budget, timeline and contact preferences.</li>
            <li><strong>How you reached the site:</strong> with your permission, we store the first page measured, the referring domain and selected campaign tags for this tab and attach them to your enquiry.</li>
            <li><strong>Analytics:</strong> if you accept, we count visits, page views, time with the page visible, contact clicks and completed enquiries. Our daily totals contain no visitor identifiers or form content. We store your choice in your browser and use session storage to count visits.</li>
          </ul>
          <h2>How we use it</h2>
          <p>We use enquiry details to reply to you, prepare proposals and manage our relationship with you. We do not sell personal information, and submitting an enquiry does not subscribe you to marketing email.</p>
          <h2>Where it is stored and who can see it</h2>
          <p>Enquiries are stored in a secured cloud database operated for us by our hosting provider. Only authorized Namtap staff can view them. Fonts on this site are served by Google Fonts, which receives your IP address when the page loads.</p>
          <h2>How long we keep it</h2>
          <p>We keep enquiry records for as long as needed to respond and to maintain business records, and delete them on request unless we are required to keep them.</p>
          <h2>Your choices</h2>
          <p>You may ask to see, correct or delete the personal information we hold about you by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. Use Privacy settings in the footer to decline or withdraw consent. This stops future tracking and clears session attribution. Previously collected totals cannot be linked back to you.</p>
          <h2>Contact</h2>
          <p>Questions about this policy can be sent to <a href={`mailto:${site.email}`}>{site.email}</a> or through the <AppLink href="/contact/">contact page</AppLink>.</p>
        </Prose>
      </section>
    </>
  );
}
