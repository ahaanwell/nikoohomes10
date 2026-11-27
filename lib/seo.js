import { CONTACT_PHONE } from "./contactInfo";

export const SITE_URL = "https://www.nikoohome10.in";
export const SITE_NAME = "Nikoo Homes 10";

export const HOME_TITLE = "Nikoo Homes 10 | Thanisandra | Studio to 4.5 BHK Apartments | Pre Launch Offers";
export const HOME_DESCRIPTION =
  "Discover Nikoo Homes 10 on Thanisandra, North Bangalore, spread across 6.8 acres with 580 apartments. Explore Studio, 1, 2, 3, 3.5, 4 & 4.5 BHK homes starting at ₹1.45 Cr onwards.";
export const DEFAULT_IMAGE_ALT = "Nikoo Homes 10";

// Real pixel sizes of the files in /public/images (some .webp files are PNG/JPEG inside).
export const IMAGES = {
  banner: { url: `${SITE_URL}/images/banners/nikoohomes10.webp`, width: 1200, height: 676 },
  costSheet: { url: `${SITE_URL}/images/costing-details.webp`, width: 320, height: 174 },
  floorPlanStudio: { url: `${SITE_URL}/images/floorplans/studio.webp` },
  floorPlan1: { url: `${SITE_URL}/images/floorplans/1bhk.webp` },
  floorPlan2: { url: `${SITE_URL}/images/floorplans/2bhk.webp` },
  floorPlan3: { url: `${SITE_URL}/images/floorplans/3bhk.webp`, width: 320, height: 247 },
  floorPlan3_5: { url: `${SITE_URL}/images/floorplans/3.5bhk.webp` },
  floorPlan4: { url: `${SITE_URL}/images/floorplans/4bhk.webp` },
  floorPlan4_5: { url: `${SITE_URL}/images/floorplans/4.5bhk.webp` },
  masterPlan: { url: `${SITE_URL}/images/master-plan.webp`, width: 720, height: 480 },
  map: { url: `${SITE_URL}/images/map-view.webp`, width: 733, height: 346 },
  amenities: { url: `${SITE_URL}/images/amenities/main.webp`, width: 1200, height: 677 },
  bangalore: { url: `${SITE_URL}/images/bangalore.webp`, width: 600, height: 350 },
  logo: { url: `${SITE_URL}/images/logo.webp`, width: 204, height: 247 },
};

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PROJECT_ID = `${SITE_URL}/#project`;

export const pageUrl = (path = "/") => `${SITE_URL}${path === "/" ? "/" : path}`;

/**
 * Full Next.js metadata for a page. `images` is a list of IMAGES entries with an `alt`.
 */
export function buildMetadata({ title, description, path, keywords = [], images = [], type = "website" }) {
  const url = pageUrl(path);
  // Social cards need ~1200px+ images, so smaller page images go after the large banner.
  const banner = { ...IMAGES.banner, alt: DEFAULT_IMAGE_ALT };
  const large = images.filter((img) => (img.width || 0) >= 1200);
  const small = images.filter((img) => (img.width || 0) < 1200);
  const ogImages = [...large, banner, ...small].filter(
    (img, i, all) => all.findIndex((o) => o.url === img.url) === i
  );

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: ogImages,
      locale: "en_IN",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImages[0].url],
    },
    category: "Real Estate",
  };
}

export const organizationNode = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: pageUrl("/"),
  logo: { "@type": "ImageObject", ...IMAGES.logo },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: CONTACT_PHONE,
    contactType: "sales",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi", "Kannada"],
  },
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: pageUrl("/"),
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

export const projectNode = {
  "@type": "ApartmentComplex",
  "@id": PROJECT_ID,
  name: "Nikoo Homes 10",
  description:
    "Nikoo Homes 10 is a proposed residential apartment development within Bhartiya City township in Thanisandra, North Bangalore. Available project information describes a 6.8-acre development with four towers and 580 apartments, offering Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK configurations in a 2B+G+24 structure. Verify pricing, approvals, RERA registration and timelines with official project documents.",
  url: pageUrl("/"),
  image: [IMAGES.banner.url, IMAGES.masterPlan.url, IMAGES.amenities.url],
  numberOfAccommodationUnits: { "@type": "QuantitativeValue", value: 580 },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bhartiya City, Thanisandra Main Road",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  containedInPlace: { "@type": "City", name: "Bengaluru", sameAs: "https://en.wikipedia.org/wiki/Bangalore" },
};

export function breadcrumbNode(path, name) {
  const items = [{ "@type": "ListItem", position: 1, name: "Home", item: pageUrl("/") }];
  if (path !== "/") items.push({ "@type": "ListItem", position: 2, name, item: pageUrl(path) });
  return { "@type": "BreadcrumbList", "@id": `${pageUrl(path)}#breadcrumb`, itemListElement: items };
}

export function webPageNode({ path, name, description, image = IMAGES.banner.url, type = "WebPage", about = true, dateModified }) {
  const url = pageUrl(path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    primaryImageOfPage: { "@type": "ImageObject", url: image },
    ...(about ? { about: { "@id": PROJECT_ID } } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

export function faqNode(path, faqs) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl(path)}#faq`,
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/**
 * Standard JSON-LD graph for a page: WebPage + breadcrumb + project (+ FAQ and any extra nodes).
 */
export function pageSchema({ path, name, title, description, image, faqs, type, withProject = true, dateModified, extra = [] }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode({ path, name: title, description, image, type, about: withProject, dateModified }),
      breadcrumbNode(path, name),
      ...(withProject ? [projectNode] : []),
      ...(faqs?.length ? [faqNode(path, faqs)] : []),
      ...extra,
    ],
  };
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
