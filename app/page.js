import AmenitiesSection from "@/components/AmenitiesSection";
import BankApprovalsSection from "@/components/BankApprovalsSection";
import BhartiyaCityGroupSection from "@/components/BhartiyaCityGroup";
import BlogSection from "@/components/BlogsSection";
import EMICalculator from "@/components/Emicalculator";
import FaqSection from "@/components/FaqSection";
import FloorPlanSection from "@/components/FloorPlanSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import MasterPlanSection from "@/components/MasterPlanSection";
import NikooHomes10vs9Section from "@/components/NikooHomes10vs9Section";
import NorthBangaloreSection from "@/components/NorthBangaloreSection";
import OverviewSection from "@/components/OverviewSection";
import PriceListSection from "@/components/PriceListSection";
import ProjectHighlights from "@/components/ProjectHighlights";
import RERASection from "@/components/ReraSection";
import ThanisandraSection from "@/components/ThanisandraSection";
import { HOME_FAQS } from "@/lib/homeFaq";
import { HOME_DESCRIPTION, HOME_TITLE, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";

const KEYWORDS = [
  "Nikoo Homes 10",
  "Nikoo Homes 10 Thanisandra",
  "Nikoo Homes 10 Bhartiya City",
  "Nikoo Homes 10 price",
  "Nikoo Homes 10 floor plan",
  "Nikoo Homes 10 Studio",
  "Nikoo Homes 10 1 BHK",
  "Nikoo Homes 10 2 BHK",
  "Nikoo Homes 10 3 BHK",
  "Nikoo Homes 10 3.5 BHK",
  "Nikoo Homes 10 4 BHK",
  "Nikoo Homes 10 4.5 BHK",
  "apartments in Thanisandra North Bangalore",
  "Bhartiya City new launch apartments",
  "new launch apartments in North Bangalore",
];

export const metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: KEYWORDS,
});

const homeSchema = pageSchema({
  path: "/",
  name: "Home",
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  faqs: HOME_FAQS,
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <HeroSection />
      <OverviewSection />
      <ProjectHighlights />
      <PriceListSection />
      <EMICalculator />
      <FloorPlanSection />
      <MasterPlanSection />
      <AmenitiesSection />
      <GallerySection />
      <LocationSection />
      <ThanisandraSection />
      <NorthBangaloreSection />
      <RERASection />
      <BankApprovalsSection />
      <NikooHomes10vs9Section />
      <BhartiyaCityGroupSection />
      <FaqSection />
      <BlogSection />
    </>
  );
}
