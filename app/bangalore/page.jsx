import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import BangalorePage from "./BangalorePage";

const PATH = "/bangalore";
const TITLE = "Bangalore Guide | Nikoo Homes 5–10 Project Locations";
const DESCRIPTION =
  "Explore Bengaluru and North Bangalore neighbourhoods, plus supplied locations, prices and details for Nikoo Homes 5–10. Compare project facts and verify current information before buying.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Bangalore city guide",
    "Bengaluru city guide",
    "Bangalore real estate",
    "Bengaluru residential projects",
    "Nikoo Homes projects in Bangalore",
    "Nikoo Homes 5 Thanisandra",
    "Nikoo Homes 6 Kogilu",
    "Nikoo Homes 7 Devanahalli",
    "Nikoo Homes 8 Bellahalli",
    "Nikoo Homes 9 Bagalur",
    "Nikoo Homes 10 Thanisandra",
    "North Bangalore project locations",
    "Bhartiya City township Bangalore",
  ],
  images: [{ ...IMAGES.banner, alt: "Bengaluru guide and Nikoo Homes project locations" }],
});

const FAQS = [
  [
    "What is Bengaluru known for?",
    "Bengaluru is Karnataka’s capital and a major centre for information technology, start-ups, research, education and other industries. Its neighbourhoods also offer a wide mix of cultural, recreational and residential environments.",
  ],
  [
    "Where is Nikoo Homes 10 located?",
    "Nikoo Homes 10 is described as a proposed residential development within Bhartiya City township in Thanisandra, North Bangalore. Confirm the exact address and route with the developer.",
  ],
  [
    "Which Nikoo Homes projects are included in this Bangalore guide?",
    "This guide summarizes the supplied project information for Nikoo Homes 5, 6, 7, 8, 9 and 10, including their stated locations, configurations, prices and timelines.",
  ],
  [
    "Where are Nikoo Homes 5, 6, 7, 8 and 9 located?",
    "The locations provided are Thanisandra for Nikoo Homes 5, Kogilu for Nikoo Homes 6, Sadahalli or Devanahalli for Nikoo Homes 7, Bellahalli on Thanisandra Main Road for Nikoo Homes 8, and KIADB Aerospace Park in Bagalur for Nikoo Homes 9. Verify exact addresses and current project details before visiting.",
  ],
  [
    "Are the listed Nikoo Homes prices and possession dates guaranteed?",
    "No. Advertised starting prices, project stages, RERA details and possession timelines are informational and may change. Confirm the latest official cost sheet, disclosures and agreement terms with the authorized sales team.",
  ],
  [
    "What should I verify before buying a home in Bengaluru?",
    "Check the project’s current Karnataka RERA registration and phase, sanctioned plans, title and approvals, exact unit area, full cost sheet, payment terms and written possession commitments. Visit the site and test your commute before deciding.",
  ],
];

const schema = pageSchema({
  path: PATH,
  name: "Bangalore",
  title: TITLE,
  description: DESCRIPTION,
  faqs: FAQS,
  dateModified: "2026-11-27",
  extra: [
    {
      "@type": "City",
      name: "Bengaluru",
      alternateName: "Bangalore",
      sameAs: "https://en.wikipedia.org/wiki/Bangalore",
      containedInPlace: { "@type": "State", name: "Karnataka" },
    },
  ],
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <BangalorePage />
      <BlogSection/>
    </>
  );
}
