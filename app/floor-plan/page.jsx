import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import FloorPlanPage from "./FloorPlanPage";

const PATH = "/floor-plan";
const TITLE = "Nikoo Homes 10 Floor Plan – Studio to 4.5 BHK Apartments";
const DESCRIPTION =
  "Explore the Nikoo Homes 10 floor plan with Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK apartment configurations in Thanisandra, North Bangalore. Request layouts and prices.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 floor plans",
    "Nikoo Homes 10 floor plan Studio to 4.5 BHK",
    "Nikoo Homes 10 apartment floor plans and sizes",
    "Nikoo Homes 10 floor plan and price",
    "Nikoo Homes 10 Studio apartment floor plan",
    "Nikoo Homes 10 1 BHK floor plan",
    "Nikoo Homes 10 2 BHK floor plan",
    "Nikoo Homes 10 3 BHK floor plan",
    "Nikoo Homes 10 3.5 BHK floor plan",
    "Nikoo Homes 10 4 BHK floor plan",
    "Nikoo Homes 10 4.5 BHK floor plan",
    "Nikoo Homes 10 6.8 acre apartment plan",
    "Nikoo Homes 10 2B G 24 tower layout",
    "Nikoo Homes 10 floor plan Thanisandra North Bangalore",
    "Bhartiya City apartment floor plans",
  ],
  images: [{ ...IMAGES.banner, alt: "Nikoo Homes 10 Studio to 4.5 BHK floor plan information in Thanisandra, North Bangalore" }],
});

const FAQS = [
  [
    "Where is Nikoo Homes 10 located?",
    "Nikoo Homes 10 is planned within Bhartiya City Township in Thanisandra, North Bangalore.",
  ],
  [
    "Which apartment configurations are listed at Nikoo Homes 10?",
    "The listed configurations are Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK apartments.",
  ],
  [
    "Are the Nikoo Homes 10 apartment sizes and floor plans available?",
    "Detailed sizes and floor plan drawings are available on request. Request the latest unit-wise area statement and approved drawings.",
  ],
  [
    "What is the starting price for a Nikoo Homes 10 apartment?",
    "The supplied starting price is ₹1.45 Cr* onwards for a Studio apartment. Prices for the other listed configurations are available on request.",
  ],
  [
    "What is the stated tower structure?",
    "The project is described as four residential towers with two basements, a ground floor and 24 upper floors (2B+G+24). Verify the latest sanctioned plans.",
  ],
  [
    "How can buyers get the latest Nikoo Homes 10 floor plans?",
    "Request the latest developer-issued floor plans and area statements. Check that the drawings correspond to the intended configuration, tower and unit.",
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
