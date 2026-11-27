import { JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import ContactPage from "./ContactPage";

const PATH = "/contact";
const TITLE = "Contact Nikoo Homes 10 | Price, Brochure & Site Visit";
const DESCRIPTION =
  "Contact the Nikoo Homes 10 enquiry team at +91 7899094424 for current pricing, Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK details, a brochure or a site visit at Bhartiya City, Thanisandra.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 contact",
    "Nikoo Homes 10 contact number",
    "Nikoo Homes 10 site visit",
    "Nikoo Homes 10 enquiry",
    "Nikoo Homes 10 brochure",
    "Nikoo Homes 10 Thanisandra Bangalore",
    "Nikoo Homes 10 price and brochure enquiry",
  ],
});

const schema = pageSchema({
  path: PATH,
  name: "Contact",
  title: TITLE,
  description: DESCRIPTION,
  type: "ContactPage",
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <ContactPage />
    </>
  );
}
