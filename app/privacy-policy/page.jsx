import { JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import PrivacyPolicyPage from "./PrivacyPolicyPage";

const PATH = "/privacy-policy";
const TITLE = "Nikoo Homes 10 Privacy Policy | Enquiry Data & Your Rights";
const DESCRIPTION =
  "Learn how the Nikoo Homes 10 information website handles personal details submitted through enquiries, including collection, use, lead processing, privacy choices and deletion requests.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 privacy policy",
    "Nikoo Homes 10 data protection",
    "Nikoo Homes 10 enquiry data",
    "Nikoo Homes 10 website privacy policy",
    "Nikoo Homes 10 personal information",
    "Nikoo Homes 10 data access and deletion requests",
  ],
});

const schema = pageSchema({
  path: PATH,
  name: "Privacy Policy",
  title: TITLE,
  description: DESCRIPTION,
  withProject: false,
  dateModified: "2026-11-27",
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <PrivacyPolicyPage />
    </>
  );
}
