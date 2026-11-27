import Link from "next/link";

const footerLinks = [
  { name: "About", link: "/about" },
  { name: "Bangalore", link: "/bangalore" },
  { name: "Contact", link: "/contact" },
  { name: "Privacy Policy", link: "/privacy-policy" },
  { name: "Disclaimer", link: "/disclaimer" },
];

export default function Footer() {
  return (
    <footer>
      <div className="bg-white p-4 flex flex-col gap-4 relative border border-gray-200">

        <div className="lg:px-6">
          <p className="text-xs text-gray-700 leading-relaxed">
            <Link href="/disclaimer" className="font-medium">Disclaimer</Link>: This is an
            independent informational website and is not an official website for the developer.
            Content is provided for general reference and may not reflect the latest project
            updates. Prices, offers, specifications, layouts, amenities, approvals, timelines
            and availability may change without notice; images are illustrative and may differ
            from the completed development. Nothing on this website creates an offer, contract
            or legal commitment. Before relying on this information or making a purchase
            decision, verify current details and applicable terms with the authorized sales team
            and review official project documents.
          </p>
        </div>

        {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Footer Links */}
          <nav aria-label="Footer" className="flex justify-center flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-gray-700">
            {footerLinks.map((item) => (
              <Link key={item.link} href={item.link} className="transition">
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-center text-xs md:text-sm text-gray-600">
            © 2026 Nikoo Homes 10. All rights reserved.
            <span className="hidden md:inline mx-2 text-gray-300">|</span>
            <br className="md:hidden" />
            Developed and Marketing by{" "}
            <a
              href="https://www.mndigitalagency.com/"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="font-medium"
            >
              M2N Digital Agency
            </a>
          </p>
      </div>
    </footer>
  );
}