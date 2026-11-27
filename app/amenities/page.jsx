import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import AmenitiesPage from "./AmenitiesPage";

const PATH = "/amenities";
const TITLE = "Nikoo Homes 10 Amenities | Thanisandra, North Bangalore";
const DESCRIPTION =
  "Explore the Nikoo Homes 10 amenities list in Thanisandra, including a swimming pool, gymnasium, yoga pavilion, mini theater, jogging track, tennis court and EV charging points. Confirm final details with the developer.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 amenities",
    "Nikoo Homes 10 amenities list",
    "Nikoo Homes 10 clubhouse",
    "Nikoo Homes 10 gymnasium",
    "Nikoo Homes 10 swimming pool",
    "Nikoo Homes 10 yoga pavilion",
    "Nikoo Homes 10 mini theater",
    "Nikoo Homes 10 jogging track",
    "Nikoo Homes 10 tennis court",
    "Nikoo Homes 10 EV charging points",
    "Nikoo Homes 10 children's parks",
    "Nikoo Homes 10 Thanisandra",
    "Nikoo Homes 10 outdoor facilities",
    "Thanisandra apartment amenities",
  ],
  images: [{ ...IMAGES.amenities, alt: "Planned lifestyle amenities at Nikoo Homes 10, Thanisandra, Bangalore" }],
});

const FAQS = [
  [
    "How many amenities are planned at Nikoo Homes 10?",
    "The currently supplied amenity list contains 15 facilities. Confirm the final list and availability with the developer.",
  ],
  [
    "What is the clubhouse size?",
    "A clubhouse is included in the currently supplied list of planned facilities. Its size and specifications should be confirmed with the developer.",
  ],
  [
    "What is the open-space allocation?",
    "An official open-space percentage has not been provided. Check the approved master plan for the project's final open-space allocation.",
  ],
  [
    "Does Nikoo Homes 10 have a gym and swimming pool?",
    "The supplied amenity list includes a gymnasium and swimming pool. Confirm their final specifications and availability with the developer.",
  ],
  [
    "Are outdoor recreational facilities included?",
    "The supplied list includes a kids activity zone, indoor games room, jogging track, tennis court and amphitheatre. Confirm their final details and locations in the official amenity schedule.",
  ],
  [
    "Where can buyers check the complete amenities list?",
    "Buyers can request the official amenity schedule, clubhouse specifications, and approved master plan from the developer or authorised sales representative.",
  ],
];

const schema = pageSchema({ path: PATH, name: "Amenities", title: TITLE, description: DESCRIPTION, image: IMAGES.amenities.url, faqs: FAQS });

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <AmenitiesPage />
      <BlogSection/>
    </>
  );
}
