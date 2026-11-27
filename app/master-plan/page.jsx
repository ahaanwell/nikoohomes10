import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import MasterPlanPage from "./MasterPlanPage";

const PATH = "/master-plan";
const TITLE = "Nikoo Homes 10 Master Plan | 8 Acres, Four Towers";
const DESCRIPTION =
  "Explore the proposed Nikoo Homes 10 master plan in Bhartiya City, Thanisandra. Available information describes an 8-acre residential development with 580 apartments across four G+35 towers; verify final plans with the developer.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 master plan",
    "Nikoo Homes 10 site layout",
    "Nikoo Homes 10 8 acre master plan",
    "Nikoo Homes 10 residential towers",
    "Nikoo Homes 10 four towers",
    "Nikoo Homes 10 580 apartments",
    "Nikoo Homes 10 apartment master plan",
    "Nikoo Homes 10 Thanisandra",
    "North Bangalore township layout",
  ],
  images: [{ ...IMAGES.masterPlan, alt: "Proposed master plan of Nikoo Homes 10 at Thanisandra, Bangalore" }],
});

const FAQS = [
  [
    "What is the total land area of Nikoo Homes 10?",
    "Available project information describes an approximately 8-acre residential development.",
  ],
  [
    "How many towers are included in the master plan?",
    "Available project information describes four residential towers with a stated G+35 structure.",
  ],
  [
    "How many apartments are planned?",
    "Available project information describes 580 apartments across the development.",
  ],
  [
    "What apartment configurations are planned?",
    "The stated configurations are 2, 2.5, 3 and 4 BHK apartments. Verify final layouts and availability with the developer.",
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
