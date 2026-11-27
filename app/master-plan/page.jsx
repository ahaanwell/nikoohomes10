import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import MasterPlanPage from "./MasterPlanPage";

const PATH = "/master-plan";
const TITLE = "Nikoo Homes 10 Master Plan – Tower Layout & Site Plan";
const DESCRIPTION =
  "Explore the Nikoo Homes 10 master plan in Thanisandra, North Bangalore. View the 6.8-acre layout, four residential towers and planned site arrangement.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 master plan",
    "Nikoo Homes 10 tower layout",
    "Nikoo Homes 10 site plan",
    "Nikoo Homes 10 6.8 acre layout",
    "Nikoo Homes 10 four residential towers",
    "Nikoo Homes 10 2B G 24 tower structure",
    "Nikoo Homes 10 internal roads and access",
    "Nikoo Homes 10 open spaces and common areas",
    "Nikoo Homes 10 parking and amenity layout",
    "Nikoo Homes 10 Thanisandra",
    "Thanisandra North Bangalore master plan",
    "Bhartiya City Township residential layout",
  ],
  images: [{ ...IMAGES.masterPlan, alt: "Nikoo Homes 10 master plan tower layout and site plan in Thanisandra, North Bangalore" }],
});

const FAQS = [
  [
    "What does the Nikoo Homes 10 master plan show?",
    "The master plan gives an overall view of the proposed site organisation, tower positioning, internal access, common areas and planned spaces. Confirm specific locations and dimensions in the latest applicable project drawings.",
  ],
  [
    "How large is the Nikoo Homes 10 site?",
    "The project information describes an approximately 6.8-acre site within Bhartiya City Township in Thanisandra, North Bangalore.",
  ],
  [
    "How many towers are planned and what is their stated structure?",
    "The project is described as having four residential towers, each with a stated structure of two basements, a ground floor and 24 upper floors (2B+G+24). Verify the current approved plans.",
  ],
  [
    "Can I use the master plan to check tower positions, access and parking?",
    "The applicable site and basement plans should be used to review tower locations, entry and exit points, internal circulation and parking access. Confirm the specific apartment and parking allocation separately.",
  ],
  [
    "Is the Nikoo Homes 10 master plan final?",
    "The page describes proposed project information. Request the latest developer-issued drawing and verify it against applicable approved plans and statutory documents before booking.",
  ],
];

const schema = pageSchema({ path: PATH, name: "Master Plan", title: TITLE, description: DESCRIPTION, image: IMAGES.masterPlan.url, faqs: FAQS });

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <MasterPlanPage />
      <BlogSection/>
    </>
  );
}
