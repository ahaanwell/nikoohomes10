import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

function DisclaimerPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <PageHero title="Disclaimer" />
        <article className="max-w-5xl mx-auto px-4 py-10 md:px-0 text-gray-800 leading-relaxed">
          <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900">
            Nikoo Homes 10 Project Information Disclaimer
          </h1>
          <div className="mt-8 space-y-8">
            <p>
              This website is an independent informational resource about Nikoo
              Homes 10 at Bhartiya City, Thanisandra, North Bangalore. Its
              purpose is to help visitors understand the project and find
              information about its location, apartment configurations,
              indicative pricing, floor plans and proposed amenities. The
              content is general guidance only and is not an offer to sell, a
              contract, a promise of availability or a legal commitment.
            </p>

            <section aria-labelledby="project-details-heading" className="space-y-3">
              <h2 id="project-details-heading" className="text-xl font-bold text-gray-900">
                Project details and information accuracy
              </h2>
              <p>
                Project facts published on this website are based on information
                available to the website when the content was prepared. For
                example, some pages may describe a 6.8-acre development with
                four towers, a stated 2B+G+24 structure and 580 apartments,
                with Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK configurations. These
                descriptions are indicative and may be revised, clarified or
                superseded by official project documents. They should not be
                treated as a representation or warranty.
              </p>
            </section>

            <section aria-labelledby="price-availability-heading" className="space-y-3">
              <h2 id="price-availability-heading" className="text-xl font-bold text-gray-900">
                Prices, offers and apartment availability
              </h2>
              <p>
                Any starting price, price range, pre-launch offer, payment
                schedule or cost estimate displayed for Nikoo Homes 10 is
                indicative and may change without notice. The final amount may
                depend on the selected apartment, its size, tower, floor,
                applicable taxes, registration, statutory charges and other
                terms. Availability can change and is not guaranteed by this
                website. Review the current written cost sheet and payment
                terms with the authorized sales team. See the{" "}
                <IntLink href="/price">Nikoo Homes 10 price information</IntLink>
                {" "}page for the indicative details published here.
              </p>
            </section>

            <section aria-labelledby="plans-amenities-heading" className="space-y-3">
              <h2 id="plans-amenities-heading" className="text-xl font-bold text-gray-900">
                Floor plans, specifications and amenities
              </h2>
              <p>
                Floor plans, dimensions, carpet or saleable areas, layouts,
                specifications, amenities and project phasing may be revised.
                Illustrations and summaries on this website may not include
                every condition, limitation or technical detail. The amenities
                list is provided for information and should not be taken as a
                guarantee that every listed facility is approved, completed,
                available or included in a particular apartment purchase.
                Confirm the latest approved plans, area statements,
                specifications and amenity schedule before making a decision.
                You can review the published{" "}
                <IntLink href="/floor-plan">floor plans</IntLink> and{" "}
                <IntLink href="/amenities">amenities information</IntLink>, then
                verify those details against official documents.
              </p>
            </section>

            <section aria-labelledby="images-heading" className="space-y-3">
              <h2 id="images-heading" className="text-xl font-bold text-gray-900">
                Images, renders and visual representations
              </h2>
              <p>
                Photographs, illustrations, sample interiors, maps, plans and
                artist impressions are displayed to help explain the project.
                They may be illustrative or representational and may differ
                from the final construction, materials, finishes, landscaping,
                views, furniture, lighting or surroundings. Refer to the
                specifications and contractual documents for the final
                deliverables.
              </p>
            </section>

            <section aria-labelledby="approvals-heading" className="space-y-3">
              <h2 id="approvals-heading" className="text-xl font-bold text-gray-900">
                Approvals, registration and professional advice
              </h2>
              <p>
                This website does not certify the legal status, title,
                approvals, registration, construction progress or compliance of
                the project. Buyers should independently verify applicable
                project registrations, sanctioned plans, permissions, title
                documents and other disclosures through official records and
                the relevant authorities. This website is not a substitute for
                legal, financial, tax or property advice; seek advice from
                qualified professionals where appropriate. Buyers can also
                consult the{" "}
                <ExtLink href="https://rera.karnataka.gov.in/">
                  Karnataka RERA website
                </ExtLink>{" "}
                and verify applicable project disclosures directly.
              </p>
            </section>

            <section aria-labelledby="booking-heading" className="space-y-3">
              <h2 id="booking-heading" className="text-xl font-bold text-gray-900">
                Enquiries, bookings and purchase decisions
              </h2>
              <p>
                Submitting an enquiry, requesting a brochure, speaking with a
                representative or visiting the website does not reserve an
                apartment or create a buyer-seller relationship, booking,
                allotment or contract. Any purchase is subject to the
                official developer documents, applicable laws and signed
                agreements. Do not rely solely on website content when making
                a financial or purchase decision.
              </p>
            </section>

            <section aria-labelledby="external-links-heading" className="space-y-3">
              <h2 id="external-links-heading" className="text-xl font-bold text-gray-900">
                External links and third-party information
              </h2>
              <p>
                This website may link to third-party or government websites for
                additional reference. Those websites are outside our control;
                their content, availability and policies may change. A link is
                not an endorsement or confirmation of project-specific
                information. Review the source and its terms independently.
              </p>
            </section>

            <section aria-labelledby="verify-heading" className="space-y-3">
              <h2 id="verify-heading" className="text-xl font-bold text-gray-900">
                What to verify before buying
              </h2>
              <p>Before paying or signing any document, request and review current official information, including:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Current price sheet, payment schedule and all applicable charges.</li>
                <li>Apartment configuration, area statement, floor plan and specifications.</li>
                <li>Project registration, approvals and sanctioned plans, where applicable.</li>
                <li>Confirmed amenities, delivery schedule, possession terms and availability.</li>
                <li>The final agreement and terms governing cancellation, payment and handover.</li>
              </ul>
              <p>
                For project-specific questions, use the{" "}
                <IntLink href="/contact">Nikoo Homes 10 contact page</IntLink>
                {" "}to reach the sales team. For information about handling
                personal details submitted through an enquiry, read the{" "}
                <IntLink href="/privacy-policy">Privacy Policy</IntLink>.
              </p>
            </section>
          </div>
        </article>
      </main>
    </>
  );
}

export default DisclaimerPage;
