import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY, CONTACT_WHATSAPP_LINK } from "@/lib/contactInfo";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

function ContactPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <PageHero title="Contact" />
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Talk to the Nikoo Homes 10 Enquiry Team
          </h1>
          <p className="max-w-3xl mx-auto mt-5 text-center leading-relaxed text-gray-700">
            Planning a home search in North Bangalore? Contact us for current
            information about <IntLink href="/"><strong>Nikoo Homes 10 at Bhartiya City,
            Thanisandra</strong></IntLink>. Ask about Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK configurations,
            indicative prices, floor plans, brochures or arranging a site
            visit. Project information can change, so request the latest
            documents before making a decision. Review the{" "}
            <IntLink href="/payment-plan" className="font-semibold"><strong>payment plan</strong></IntLink>,{" "}
            <IntLink href="/eoi" className="font-semibold"><strong>EOI details</strong></IntLink>{" "}
            and <IntLink href="/download-brochure" className="font-semibold"><strong>project brochure</strong></IntLink>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a href={`tel:${CONTACT_PHONE}`} rel="nofollow" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-white">
              <FaPhoneAlt aria-hidden="true" /> Call {CONTACT_PHONE_DISPLAY}
            </a>
            <a href={CONTACT_WHATSAPP_LINK} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-primary px-5 py-3 font-semibold">
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <section aria-labelledby="contact-information-heading">
              <h2 id="contact-information-heading" className="text-xl font-bold">What you can ask us</h2>
              <p className="mt-3 leading-relaxed">
                Use the enquiry options for current availability, cost-sheet
                requests, configuration details, brochure requests and site
                visit coordination. The form collects contact details so the
                team can respond; for a question about a specific apartment
                configuration, call or message using the contact options above.
              </p>
              <h3 className="mt-6 text-lg font-semibold">Explore project details</h3>
              <ul className="mt-4 list-disc space-y-3 pl-6">
                <li><IntLink href="/price" className="font-semibold">View indicative prices</IntLink></li>
                <li><IntLink href="/floor-plan" className="font-semibold">Explore apartment configurations</IntLink></li>
                <li><IntLink href="/master-plan" className="font-semibold">Review the master plan</IntLink></li>
                <li><IntLink href="/amenities" className="font-semibold">See planned amenities</IntLink></li>
                <li><IntLink href="/location" className="font-semibold">Learn about the Thanisandra location</IntLink></li>
              </ul>
              <h3 className="mt-6 text-lg font-semibold">Project location</h3>
              <p className="mt-2">
                <FaMapMarkerAlt className="mr-2 inline" aria-hidden="true" />
                Bhartiya City township, Thanisandra, North Bangalore
              </p>
              <p className="mt-3 leading-relaxed">
                Check routes and travel times for your own schedule, and verify
                the exact site address before arranging a visit.
              </p>
            </section>
            <section aria-labelledby="enquiry-heading">
              <h2 id="enquiry-heading" className="text-xl font-bold">Send an enquiry</h2>
              <p className="mt-3 mb-5 leading-relaxed">
                Share your name, mobile number and email address using the
                form. The enquiry team can follow up about the information you
                request. Read our{" "}
                <IntLink href="/privacy-policy" className="font-semibold">privacy policy</IntLink>
                {" "}to learn how submitted contact details are handled.
              </p>
              <LeadForm />
              <p className="mt-5 text-sm leading-relaxed text-gray-600">
                Submitting an enquiry does not reserve an apartment or create a
                booking. Confirm prices, approvals, availability and purchase
                terms against current official project documents.
              </p>
            </section>
            <section aria-labelledby="regulatory-information-heading">
              <h2 id="regulatory-information-heading" className="text-xl font-bold">Verify before you decide</h2>
              <p className="mt-3 leading-relaxed">
                Project details shared online are for general information.
                Review the current cost sheet, area statement, sanctioned
                plans, applicable registration details and agreement terms
                directly with the authorized sales team before making a
                purchase decision.
              </p>
              <p className="mt-3">
                Verify RERA information through{" "}
                <ExtLink href="https://rera.karnataka.gov.in/" className="font-semibold">Karnataka RERA</ExtLink>.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

export default ContactPage;
