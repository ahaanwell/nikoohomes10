import { ExtLink, IntLink } from "@/components/SeoLinks";
import PageHero from "@/components/PageHero";

function AboutPage() {
  return (
    <main className="w-full bg-white px-4 md:px-0">
      <PageHero title="About" />
      <article className="max-w-5xl mx-auto px-4 py-10 md:px-0 text-gray-800 leading-relaxed">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          About Nikoo Homes 10 in Thanisandra
        </h1>

        <div className="mt-8 space-y-8">
          <section aria-labelledby="project-overview-heading" className="space-y-4">
            <h2 id="project-overview-heading" className="text-xl font-bold text-gray-900">
              A proposed residential project at Bhartiya City
            </h2>
            <p>
              <a href="https://www.nikoohome10.in/"><strong>Nikoo Homes 10</strong></a> is a proposed apartment development within
              Bhartiya City township in Thanisandra, North Bangalore. The
              project information currently available describes an
              approximately 8-acre site with 580 apartments across four towers
              and a stated structure of ground plus 35 floors (G+35). Planned
              home choices include 2, 2.5, 3 and 4 BHK configurations.
            </p>
            <p>
              The indicative starting price currently published for a 2 BHK
              home is ₹1.45 crore onwards. This is a starting reference, not a
              final offer: apartment size, floor, tower, availability and
              applicable charges can affect the final cost. Confirm every
              project detail using the latest official documents before making
              a purchase decision.
            </p>
          </section>

          <section aria-labelledby="project-facts-heading" className="space-y-4">
            <h2 id="project-facts-heading" className="text-xl font-bold text-gray-900">
              Nikoo Homes 10 project facts
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Project location", "Bhartiya City, Thanisandra"],
                ["Development area", "Approximately 8 acres"],
                ["Planned apartments", "580"],
                ["Residential towers", "4"],
                ["Stated tower structure", "Ground + 35 floors (G+35)"],
                ["Apartment configurations", "2, 2.5, 3 and 4 BHK"],
                ["Indicative starting price", "₹1.45 crore onwards for 2 BHK"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm text-gray-600">{label}</p>
                  <p className="font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600">
              These are indicative details based on information currently
              available on this website. Project approvals and official
              disclosures take precedence.
            </p>
          </section>

          <section aria-labelledby="home-options-heading" className="space-y-4">
            <h2 id="home-options-heading" className="text-xl font-bold text-gray-900">
              Apartment options for different household needs
            </h2>
            <p>
              The stated 2, 2.5, 3 and 4 BHK range gives homebuyers several
              configurations to compare, from compact household layouts to
              larger homes. The right choice depends on the approved floor
              plan, usable area, room arrangement, budget and intended use.
              Unit sizes and tower-wise availability should be requested
              directly, rather than inferred from a configuration label.
            </p>
            <p>
              Compare the current{" "}
              <IntLink href="/floor-plan" className="font-semibold">Nikoo Homes 10 floor plans</IntLink>
              {" "}with the{" "}
              <IntLink href="/price" className="font-semibold">indicative price information</IntLink>
              {" "}and ask for the latest area statement and cost sheet for the
              exact apartment under consideration.
            </p>
          </section>

          <section aria-labelledby="location-context-heading" className="space-y-4">
            <h2 id="location-context-heading" className="text-xl font-bold text-gray-900">
              Thanisandra and the Bhartiya City setting
            </h2>
            <p>
              Thanisandra is a residential and commercial locality in North
              Bangalore. Nikoo Homes 10 is described as part of the larger
              Bhartiya City township, so buyers may wish to assess both the
              apartment development and the surrounding township environment.
              The{" "}
              <ExtLink href="https://bhartiyacity.com/" className="font-semibold">
                Bhartiya City website
              </ExtLink>
              {" "}provides additional background about the township.
            </p>
            <p>
              Nearby destinations such as Manyata Tech Park, Bhartiya Mall of
              Bengaluru, Chaman Bhartiya School and REVA University may be
              relevant when comparing locations. Routes, distances and travel
              times vary by destination and traffic; check them independently
              and confirm the exact project access point before planning a
              visit. Read more about the{" "}
              <IntLink href="/location" className="font-semibold">Nikoo Homes 10 location</IntLink>.
            </p>
          </section>

          <section aria-labelledby="amenities-heading" className="space-y-4">
            <h2 id="amenities-heading" className="text-xl font-bold text-gray-900">
              Amenities and shared spaces
            </h2>
            <p>
              The amenities information published for Nikoo Homes 10 describes
              fitness, recreation, family and community facilities. The list
              can help buyers identify questions to ask, but it should not be
              treated as a guarantee that every feature is approved, included
              in a specific unit or available at handover. Request the latest
              amenity schedule and confirm its specifications, location and
              delivery phase. Review the{" "}
              <IntLink href="/amenities" className="font-semibold">Nikoo Homes 10 amenities</IntLink>
              {" "}page and the{" "}
              <IntLink href="/master-plan" className="font-semibold">master plan</IntLink>.
            </p>
          </section>

          <section aria-labelledby="buyer-checklist-heading" className="space-y-4">
            <h2 id="buyer-checklist-heading" className="text-xl font-bold text-gray-900">
              What to review before choosing an apartment
            </h2>
            <p>
              Before paying a booking amount or signing an agreement, request
              and review the current documents for the specific home you are
              considering. Important checks include:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Applicable registration details and sanctioned project plans.</li>
              <li>Apartment carpet area, layout, orientation and specifications.</li>
              <li>Complete price sheet, taxes, statutory costs and payment schedule.</li>
              <li>Confirmed amenities, maintenance terms and delivery phases.</li>
              <li>Written construction, completion and possession commitments.</li>
            </ul>
            <p>
              For further information or to request a site visit, use the{" "}
              <IntLink href="/contact" className="font-semibold">Nikoo Homes 10 contact page</IntLink>.
              This independent information resource is separate from the
              official website of the developer. Read the{" "}
              <IntLink href="/disclaimer" className="font-semibold">project disclaimer</IntLink>
              {" "}for details about the indicative nature of published content.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}

export default AboutPage;
