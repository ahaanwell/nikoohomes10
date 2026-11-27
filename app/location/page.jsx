import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import LocationPage from "./LocationPage";

const PATH = "/location";
const TITLE = "Nikoo Homes 10 Location | Thanisandra, North Bangalore";
const DESCRIPTION =
  "Explore Nikoo Homes 10 at Bhartiya City township in Thanisandra, North Bangalore. Learn about nearby destinations, road connectivity and access to local facilities; confirm routes and travel times before visiting.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 location",
    "Nikoo Homes 10 Thanisandra",
    "Nikoo Homes 10 North Bangalore location",
    "Nikoo Homes 10 connectivity",
    "Nikoo Homes 10 airport connectivity",
    "Nikoo Homes 10 metro connectivity",
    "places near Nikoo Homes 10",
    "Thanisandra connectivity",
    "Bhartiya City township location",
  ],
  images: [{ ...IMAGES.map, alt: "Nikoo Homes 10 location at Bhartiya City, Thanisandra, North Bangalore" }],
});

const FAQS = [
  [
    "Where is Nikoo Homes 10 located?",
    "Nikoo Homes 10 is described as part of Bhartiya City township in Thanisandra, North Bangalore. Confirm the exact project address and entrance with the developer before travelling.",
  ],
  [
    "How is Nikoo Homes 10 connected to the airport?",
    "Thanisandra connects to destinations across North Bangalore by road. Check current routes and traffic conditions for travel to Kempegowda International Airport.",
  ],
  [
    "Is metro connectivity available near Nikoo Homes 10?",
    "Check the current Bengaluru Metro Rail Corporation network and station information for operating services and planned corridors. Confirm the nearest practical station and onward route.",
  ],
  [
    "Which employment destinations are in the wider area?",
    "Manyata Tech Park and commercial destinations in North Bangalore are among the employment hubs that residents may consider. Verify distances and travel times from the project.",
  ],
  [
    "Are schools and hospitals available near the project?",
    "Thanisandra and surrounding North Bangalore neighbourhoods have educational, healthcare and retail destinations. Check their locations, services and travel times directly before relying on proximity.",
  ],
  [
    "What should buyers consider when evaluating the location?",
    "Compare commute routes, nearby services, local infrastructure and the project's approved documents. Visit the area at different times and verify all claims independently.",
  ],
];

const schema = pageSchema({ path: PATH, name: "Location", title: TITLE, description: DESCRIPTION, image: IMAGES.banner.url, faqs: FAQS });

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <LocationPage />
      <BlogSection/>
    </>
  );
}
