import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Prose } from "@/components/site/Cards";
import { AppLink } from "@/components/site/AppLink";
import { site } from "@/config/site";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/terms-of-use")({ head: () => headFor("/terms-of-use/"), component: Page });

function Page() {
  return (
    <>
      <PageHero path="/terms-of-use/" title="Terms of Use" intro="Last updated 19 December 2026." />
      <section className="container-x py-12 md:py-16">
        <Prose>
          <p>These terms apply to your use of the {site.legalName} website. By using the site you agree to them.</p>
          <h2>Information on this site</h2>
          <p>Content is provided for general information about our services. It is not professional advice for your specific situation and does not form a contract. Prices shown are starting points; binding prices are given only in a written proposal.</p>
          <h2>Intellectual property</h2>
          <p>The Namtap name, logo and site content belong to {site.legalName}. You may link to and quote from the site with attribution. Automated collection of content for training artificial-intelligence models is not permitted.</p>
          <h2>Enquiries</h2>
          <p>Information you submit is handled as described in our <AppLink href="/privacy-policy/">Privacy Policy</AppLink>. Please do not send confidential information through the contact form.</p>
          <h2>Liability</h2>
          <p>We take care to keep the site accurate and available but provide it without warranties, and to the extent permitted by law are not liable for losses arising from its use. Links to other websites are provided for convenience; we are not responsible for their content.</p>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of Canada and the province in which {site.legalName} is registered.</p>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </Prose>
      </section>
    </>
  );
}
