import { JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import AboutPage from "./AboutPage";

const PATH = "/about";
const TITLE = "About Nikoo Homes 10 | Bhartiya City, Thanisandra";
const DESCRIPTION =
  "About Nikoo Homes 10 at Bhartiya City, Thanisandra: proposed 8-acre development, 580 apartments, four towers, 2, 2.5, 3 and 4 BHK homes, and key buyer checks.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "about Nikoo Homes 10",
    "Nikoo Homes 10 Thanisandra",
    "Bhartiya City developer",
    "Bhartiya City Bangalore",
    "Nikoo Homes 10 project details",
    "Nikoo Homes 10 developer",
    "Nikoo Homes 10 Bhartiya City",
    "Nikoo Homes 10 apartments Thanisandra",
    "Nikoo Homes 10 project overview",
  ],
});

const schema = pageSchema({
  path: PATH,
  name: "About",
  title: TITLE,
  description: DESCRIPTION,
  type: "AboutPage",
  dateModified: "2026-11-27",
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <AboutPage />
    </>
  );
}
