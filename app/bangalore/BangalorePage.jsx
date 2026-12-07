import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

const NIKOO_PROJECTS = [
  {
    name: "Nikoo Homes 5",
    details: [
      ["Location", "Thanisandra, Bangalore"],
      ["Builder", "Bhartiya City"],
      ["Project type and status", "Apartments | Launch"],
      ["Starting price", "₹1.31 Cr* onwards"],
      ["Land area and towers", "8 acres | 5 towers"],
      ["Apartment types", "2, 2.5, 3 and 4 BHK"],
      ["Unit sizes", "1,144–2,553 sq. ft."],
      ["Total homes", "1,500+ units"],
      ["Tower structure", "2B + G + 38 floors"],
      ["RERA", "Awaited"],
      ["Possession timeline", "2028 (as currently provided)"],
    ],
  },
  {
    name: "Nikoo Homes 6",
    details: [
      ["Location", "Kogilu, Bengaluru"],
      ["Builder", "Bhartiya City"],
      ["Project type and status", "Apartments | Launch"],
      ["Starting price", "₹1.43 Cr* onwards"],
      ["Land area and towers", "8 acres | 5 towers"],
      ["Apartment types", "2, 2.5, 3 and 4 BHK"],
      ["Unit sizes", "1,144–2,553 sq. ft."],
      ["Total homes", "632+ units"],
      ["Tower structure", "2B + G + 17 floors"],
      ["RERA", "PRM/KA/RERA/1251/472/PR/160124/006543"],
      ["Possession timeline", "2029 (as currently provided)"],
    ],
  },
  {
    name: "Nikoo Homes 7",
    details: [
      ["Location", "Sadahalli / Devanahalli, North Bengaluru"],
      ["Builder", "Bhartiya City"],
      ["Project type and status", "Apartments | Launch"],
      ["Starting price", "₹1.20 Cr* onwards"],
      ["Land area and towers", "29 acres | 10 towers"],
      ["Apartment types", "2, 3 and 4 BHK"],
      ["Unit sizes", "1,140–2,600 sq. ft."],
      ["Total homes", "2,000 units"],
      ["Tower structure", "2B + G + 22 floors"],
      ["RERA", "To be announced"],
      ["Possession timeline", "2030 (as currently provided)"],
    ],
  },
  {
    name: "Nikoo Homes 8",
    details: [
      ["Location", "Bellahalli, Thanisandra Main Road, North Bangalore"],
      ["Builder", "Bhartiya City"],
      ["Project type and status", "Apartments | Launch"],
      ["Starting price", "₹1.38 Cr* onwards"],
      ["Land area and towers", "12 acres | 3 towers"],
      ["Apartment types", "2, 2.5, 3 and 4 BHK"],
      ["Unit sizes", "1,165–3,200 sq. ft."],
      ["Total homes", "500 units"],
      ["Tower structure", "2B + G + 16 / 24 floors"],
      ["RERA", "PRM/KA/RERA/1251/309/PR/070526/008628"],
      ["Possession timeline", "On request"],
    ],
  },
  {
    name: "Nikoo Homes 9",
    details: [
      ["Location", "KIADB Aerospace Park, Bagalur, North Bengaluru"],
      ["Builder", "Bhartiya City"],
      ["Project type and status", "Apartments | Pre-launch"],
      ["Starting price", "₹1.20 Cr* onwards"],
      ["Land area and towers", "17 acres | 5 towers"],
      ["Apartment types", "2, 3 and 4 BHK"],
      ["Unit sizes", "1,165–2,500 sq. ft."],
      ["Total homes", "1,500 units"],
      ["Tower structure", "2B + G + 17 floors"],
      ["RERA", "Awaited"],
      ["Possession timeline", "On request"],
    ],
  },
  {
    name: "Nikoo Homes 10",
    details: [
      ["Location", "Bhartiya City, Thanisandra, North Bangalore"],
      ["Builder", "Bhartiya City"],
      ["Project type and status", "Apartments | New launch (verify current status)"],
      ["Starting price", "₹1.45 Cr onwards for Studio"],
      ["Land area and towers", "6.8 acres | 4 towers"],
      ["Apartment types", "Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK"],
      ["Unit sizes", "Request current area statement"],
      ["Total homes", "580 apartments"],
      ["Tower structure", "2B + G + 24"],
      ["RERA", "Application status and registration to be verified"],
      ["Launch date", "Jan 2027"],
      ["Completion date", "Dec 3032"],
      ["Possession", "3032"],
    ],
  },
];

function BangalorePage() {
  return (
    <main className="w-full bg-white px-4 md:px-0">
      <PageHero title="Bangalore" />
      <article className="max-w-5xl mx-auto px-4 py-10 md:px-0 space-y-8 text-gray-800 leading-relaxed">
        <header className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900">
            Bengaluru City Guide and Nikoo Homes Project Locations
          </h1>
          <div className="w-full h-px bg-gray-200 mb-6" />
          <img width={1000} height={664}
              className="w-full lg:w-1/2 m-auto mb-6"
              src="/images/bangalore.webp"
              alt="Bangalore"
              title="Bangalore"
              loading="lazy"
            />
          <p>
            Bengaluru, also known as Bangalore, is Karnataka&apos;s capital and
            a major centre for technology, business, education and healthcare.
            The city brings together established neighbourhoods, growing
            employment districts, cultural destinations and a range of
            residential choices. When comparing a home in Bangalore, consider
            the specific locality and daily commute as carefully as the
            apartment itself.
          </p>
        </header>

        <section aria-labelledby="bengaluru-highlights-heading" className="space-y-4">
          <h2 id="bengaluru-highlights-heading" className="text-xl font-bold text-gray-900">
            What makes Bengaluru a place to explore
          </h2>
          <p>
            The city&apos;s appeal is not limited to one business district or
            one type of neighbourhood. Its universities, hospitals, technology
            campuses, shopping areas, parks and food scene serve residents
            across different parts of the metropolitan area. Public transport
            and road networks continue to develop, but commute times can vary
            significantly with route, time of day and traffic.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Employment:</strong> Technology, aerospace, manufacturing, research and service-sector workplaces are spread across the city.</li>
            <li><strong>Education and healthcare:</strong> Residents can choose from institutions and medical facilities located in different neighbourhoods.</li>
            <li><strong>Culture and recreation:</strong> Bengaluru offers parks, heritage locations, arts, restaurants and community activities.</li>
            <li><strong>Transport choices:</strong> Metro, bus and road options vary by locality; check current routes and operating status for your commute.</li>
          </ul>
          <p>
            For general reference, see{" "}
            <ExtLink href="https://en.wikipedia.org/wiki/Bangalore">
              Bengaluru city background
            </ExtLink>
            , the{" "}
            <ExtLink href="https://english.bmrc.co.in/">
              Bengaluru Metro Rail Corporation
            </ExtLink>
            {" "}and{" "}
            <ExtLink href="https://www.bengaluruairport.com/">
              Kempegowda International Airport
            </ExtLink>
            . These sources provide city and transport information; they do not
            confirm project-specific travel times.
          </p>
        </section>

        <section aria-labelledby="north-bengaluru-heading" className="space-y-4">
          <h2 id="north-bengaluru-heading" className="text-xl font-bold text-gray-900">
            North Bangalore: compare each locality individually
          </h2>
          <p>
            North Bengaluru includes distinct locations such as Thanisandra,
            Kogilu, Bellahalli, Hebbal, Yelahanka, Bagalur, Sadahalli and
            Devanahalli. Some residents focus on access to Manyata Tech Park or
            the airport corridor; others may prioritise schools, shopping,
            healthcare or a particular commute. These places are not
            interchangeable: check the exact project address, route, distance
            and current traffic conditions before deciding that a location
            suits your needs.
          </p>
          <p>
            Nikoo Homes projects are described in several of these areas. The
            project details below are included to help with an initial
            comparison, not as confirmation of current availability, prices,
            approvals or possession dates.
          </p>
        </section>

        <section aria-labelledby="nikoo-projects-heading" className="space-y-5">
          <div className="space-y-3">
            <h2 id="nikoo-projects-heading" className="text-xl font-bold text-gray-900">
              Nikoo Homes projects in Bangalore and Bengaluru
            </h2>
            <p>
              Compare the locations and project details supplied for Nikoo
              Homes 5, 6, 7, 8, 9 and 10. Starting prices are indicative
              references; stages, RERA details, unit sizes and timelines can
              change. Verify current information with official project
              documents and the authorized sales team.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {NIKOO_PROJECTS.map((project) => (
              <section
                key={project.name}
                aria-labelledby={`${project.name.toLowerCase().replaceAll(" ", "-")}-heading`}
                className="rounded-xl border border-gray-200 p-5 shadow-sm"
              >
                <h3
                  id={`${project.name.toLowerCase().replaceAll(" ", "-")}-heading`}
                  className="text-lg font-bold text-gray-900"
                >
                  {project.name}
                </h3>
                <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.details.map(([label, value]) => (
                    <div key={label} className="min-w-0">
                      <dt className="text-sm text-gray-600">{label}</dt>
                      <dd className="font-medium break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
          <p className="text-sm text-gray-600">
            *Advertised starting prices and possession timelines are not
            guarantees. Prices may exclude taxes, registration and other
            charges. RERA status, sanctioned plans, exact unit areas,
            availability and commitments should be checked against current
            official records and signed documents.
          </p>
        </section>

        <section aria-labelledby="nikoo-homes-10-heading" className="space-y-4">
          <h2 id="nikoo-homes-10-heading" className="text-xl font-bold text-gray-900">
            About Nikoo Homes 10 at Bhartiya City, Thanisandra
          </h2>
          <p>
            This website focuses on Nikoo Homes 10, which is described as a
            proposed residential development within Bhartiya City township in
            Thanisandra. Current project information lists Studio, 1, 2, 3,
            3.5, 4 and 4.5 BHK homes, a 6.8-acre site, four towers and 580
            apartments. The supplied starting price for a Studio is ₹1.45
            crore onwards. Treat these as preliminary details and check
            the current price sheet, area statement and approvals.
          </p>
          <p>
            Continue to the{" "}
            <IntLink href="/location">Nikoo Homes 10 location guide</IntLink>,{" "}
            <IntLink href="/price">price information</IntLink>,{" "}
            <IntLink href="/floor-plan">apartment configurations</IntLink>,{" "}
            <IntLink href="/master-plan">master plan</IntLink> and{" "}
            <IntLink href="/amenities">amenities list</IntLink>. For a project
            enquiry or site visit, use the{" "}
            <IntLink href="/contact">contact page</IntLink>. You can also read
            {" "}<IntLink href="/investment"><strong>Nikoo Homes 10 investment</strong></IntLink>{" "}
            and <IntLink href="/project-plan"><strong>project plan</strong></IntLink> information.
          </p>
        </section>

        <section aria-labelledby="compare-before-buying-heading" className="space-y-4">
          <h2 id="compare-before-buying-heading" className="text-xl font-bold text-gray-900">
            How to compare Bangalore residential projects
          </h2>
          <p>
            A useful comparison goes beyond the advertised price or a project
            name. Visit the location, test your regular commute, compare the
            total cost of the specific apartment and read the legal and
            technical documents before paying or signing.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              Confirm the project&apos;s current RERA registration and phase
              through the{" "}
              <ExtLink href="https://rera.karnataka.gov.in/">
                Karnataka RERA portal
              </ExtLink>
              .
            </li>
            <li>Review sanctioned plans, exact carpet area, specifications and the apartment agreement.</li>
            <li>Request a complete cost sheet, including taxes, registration and other applicable charges.</li>
            <li>Check the latest written possession date, construction status and cancellation terms.</li>
            <li>Compare actual travel routes and services near the exact project entrance.</li>
          </ul>
          <p>
            The information on this page is an independent overview and is not
            an official offer or a substitute for project documents. Read the{" "}
            <IntLink href="/disclaimer">website disclaimer</IntLink> and verify
            all material details before making a decision.
          </p>
        </section>
      </article>
    </main>
  );
}

export default BangalorePage;
