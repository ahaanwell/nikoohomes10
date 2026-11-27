import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import FloorPlanPage from "./FloorPlanPage";

const PATH = "/floor-plan";
const TITLE = "Nikoo Homes 10 Floor Plans | 2, 2.5, 3 & 4 BHK, Thanisandra";
const DESCRIPTION =
  "Explore the proposed 2, 2.5, 3 and 4 BHK configurations at Nikoo Homes 10 in Thanisandra. Apartment sizes and detailed floor plans are available on request; verify approved drawings with the developer.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 floor plans",
    "Nikoo Homes 10 floor plan and apartment sizes",
    "Nikoo Homes 10 2 BHK floor plan",
    "Nikoo Homes 10 2.5 BHK floor plan",
    "Nikoo Homes 10 3 BHK floor plan",
    "Nikoo Homes 10 4 BHK floor plan",
    "Nikoo Homes 10 apartment sizes",
    "Nikoo Homes 10 apartment layout Thanisandra",
    "Nikoo Homes 10 tower-wise floor plan",
  ],
  images: [{ ...IMAGES.banner, alt: "Nikoo Homes 10 proposed apartment floor plans, Thanisandra, Bangalore" }],
});

const FAQS = [
  [
    "What apartment configurations are available?",
    "The supplied apartment information includes 2, 2.5, 3 and 4 BHK configurations.",
  ],
  [
    "What are the apartment sizes?",
    "Detailed apartment sizes have not been provided. Request the latest unit-wise area statement and approved floor plans.",
  ],
  [
    "How many residential towers are planned?",
    "Available project information describes four towers. Verify final tower and floor details against approved plans.",
  ],
  [
    "How many apartments are planned?",
    "Available project information describes 580 apartments across the development.",
  ],
  [
    "What is the tower structure?",
    "The stated structure is ground floor plus 35 upper floors (G+35), subject to verification against sanctioned plans.",
  ],
  [
    "Where can buyers obtain detailed floor plans?",
    "Buyers should request official apartment drawings, carpet area statements, tower schedules, and configuration-wise availability from the developer.",
  ],
];

const schema = pageSchema({
  path: PATH,
  name: "Floor Plan",
  title: TITLE,
  description: DESCRIPTION,
  image: IMAGES.banner.url,
  faqs: FAQS,
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <FloorPlanPage />
      <BlogSection/>
    </>
  );
}
