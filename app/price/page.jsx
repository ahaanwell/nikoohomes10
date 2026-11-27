import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import PricePage from "./PricePage";

const PATH = "/price";
const TITLE = "Nikoo Homes 10 Price | 2, 2.5, 3 & 4 BHK, Thanisandra";
const DESCRIPTION =
  "Check the Nikoo Homes 10 price in Thanisandra: 2 BHK apartments start at ₹1.45 Cr onwards; prices and sizes for 2.5, 3 and 4 BHK homes are available on request. Verify the latest cost sheet.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 price list",
    "Nikoo Homes 10 apartment price",
    "Nikoo Homes 10 price per square foot",
    "Nikoo Homes 10 2 BHK price",
    "Nikoo Homes 10 2.5 BHK price",
    "Nikoo Homes 10 3 BHK price",
    "Nikoo Homes 10 4 BHK price",
    "Nikoo Homes 10 apartment sizes",
    "Nikoo Homes 10 price Thanisandra",
    "North Bangalore apartment prices",
  ],
  images: [{ ...IMAGES.costSheet, alt: "Nikoo Homes 10 indicative price and cost sheet, Thanisandra, Bangalore" }],
});

const FAQS = [
  [
    "What is the starting price of Nikoo Homes 10?",
    "The supplied indicative starting price is ₹1.45 Cr onwards for a 2 BHK apartment. Prices for 2.5, 3 and 4 BHK apartments are available on request.",
  ],
  [
    "What is the price of a 2 BHK apartment in Nikoo Homes 10?",
    "The indicative starting price for a 2 BHK apartment is ₹1.45 Cr onwards. Confirm the unit size, availability and final price with the latest cost sheet.",
  ],
  [
    "What is the price of a 3 BHK apartment?",
    "The price and size of 3 BHK apartments are available on request. Ask for the latest unit-wise quotation and approved area statement.",
  ],
  [
    "What is the price of a 4 BHK apartment?",
    "The price and size of 4 BHK apartments are available on request. Ask for the latest unit-wise quotation and approved area statement.",
  ],
  [
    "Does the Nikoo Homes 10 Price include registration and taxes?",
    "The supplied starting prices do not confirm whether registration, stamp duty, taxes, or other additional charges are included. Buyers should obtain an updated cost sheet from the developer.",
  ],
  [
    "How can buyers confirm the latest apartment prices?",
    "Prospective buyers should contact the developer or authorised sales representative for the latest availability, apartment-specific quotation, payment schedule, and complete cost breakdown.",
  ],
];

const schema = pageSchema({ path: PATH, name: "Price", title: TITLE, description: DESCRIPTION, image: IMAGES.costSheet.url, faqs: FAQS });

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <PricePage />
      <BlogSection/>
    </>
  );
}
