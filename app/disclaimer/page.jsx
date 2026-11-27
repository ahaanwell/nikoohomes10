import { JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import DisclaimerPage from "./DisclaimerPage";

const PATH = "/disclaimer";
const TITLE = "Nikoo Homes 10 Disclaimer | Thanisandra Project Information";
const DESCRIPTION =
  "Read the Nikoo Homes 10 disclaimer covering indicative prices, apartment plans, amenities, images, approvals, availability and purchase decisions. Verify current details with the authorized sales team.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 disclaimer",
    "Nikoo Homes 10 project information disclaimer",
    "Nikoo Homes 10 Thanisandra disclaimer",
    "Nikoo Homes 10 indicative prices and plans",
    "Nikoo Homes 10 project information accuracy",
    "Nikoo Homes 10 apartment purchase disclaimer",
  ],
});

const schema = pageSchema({
  path: PATH,
  name: "Disclaimer",
  title: TITLE,
  description: DESCRIPTION,
  withProject: false,
  dateModified: "2026-11-27",
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <DisclaimerPage />
    </>
  );
}
