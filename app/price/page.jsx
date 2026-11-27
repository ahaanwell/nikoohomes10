import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import PricePage from "./PricePage";

const PATH = "/price";
const TITLE = "Nikoo Homes 10 Price | Studio to 4.5 BHK, Thanisandra";
const DESCRIPTION =
  "Nikoo Homes 10 in Thanisandra: Studio price from ₹1.45 Cr* onwards. Sizes for all layouts and prices for 1, 2, 3, 3.5, 4 and 4.5 BHK are on request.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Nikoo Homes 10 price list",
    "Nikoo Homes 10 price list Bangalore",
    "Nikoo Homes 10 apartment price",
    "Nikoo Homes 10 total cost",
    "Nikoo Homes 10 cost sheet",
    "Nikoo Homes 10 Studio price",
    "Nikoo Homes 10 1 BHK price",
    "Nikoo Homes 10 2 BHK price",
    "Nikoo Homes 10 3 BHK price",
    "Nikoo Homes 10 3.5 BHK price",
    "Nikoo Homes 10 4 BHK price",
    "Nikoo Homes 10 4.5 BHK price",
    "Nikoo Homes 10 apartment sizes",
    "Nikoo Homes 10 price Thanisandra",
    "North Bangalore apartment prices",
  ],
  images: [{ ...IMAGES.costSheet, alt: "Nikoo Homes 10 indicative price and cost sheet, Thanisandra, Bangalore" }],
});

const FAQS = [
  [
    "What is the starting price of Nikoo Homes 10?",
    "The supplied starting price is ₹1.45 Cr onwards for a Studio apartment. Prices for 1, 2, 3, 3.5, 4 and 4.5 BHK apartments are available on request.",
  ],
  [
    "What is the price of a 2 BHK apartment in Nikoo Homes 10?",
    "The 2 BHK price is available on request. The supplied starting price of ₹1.45 Cr onwards applies to Studio apartments. Confirm unit size, availability and final pricing with the latest cost sheet.",
  ],
  [
    "What is the starting price for a Studio apartment?",
    "The supplied starting price for a Studio apartment is ₹1.45 Cr onwards. Verify current availability, unit size and the complete cost with the latest price sheet.",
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
