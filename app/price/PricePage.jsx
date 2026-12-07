/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { IntLink } from "@/components/SeoLinks";

const priceData = [
  { type: "Studio", size: "On Request", price: "₹1.45 Cr* onwards" },
  { type: "1 BHK", size: "On Request", price: "On Request" },
  { type: "2 BHK", size: "On Request", price: "On Request" },
  { type: "3 BHK", size: "On Request", price: "On Request" },
  { type: "3.5 BHK", size: "On Request", price: "On Request" },
  { type: "4 BHK", size: "On Request", price: "On Request" },
  { type: "4.5 BHK", size: "On Request", price: "On Request" },
];

function PricePage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Price"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Nikoo Homes 10 Price List in Thanisandra, Bangalore
          </h1>
          <DownloadActions />
          <div className="mt-8 space-y-6 text-gray-800 leading-relaxed">
            <p>
              This page summarizes the currently supplied{" "}
              <strong>Nikoo Homes 10 price list</strong> for the proposed
              apartments at <b>Bhartiya City</b>, <b>Thanisandra, North Bangalore</b>. The
              listed starting price is{" "}
              <strong>₹1.45 crore onwards for a Studio apartment</strong>.
              Prices and sizes for 1, 2, 3, 3.5, 4 and 4.5 BHK homes are on
              request. Ask for a current, unit-specific quotation before
              comparing or relying on any advertised amount.
            </p>
            <p>
              The project information presented on this website describes a
              6.8-acre development with a 2B+G+24 structure. These details and
              the prices below are informational, may change, and should be
              checked against current project documents and the latest
              developer-issued cost sheet.
            </p>

            <section aria-labelledby="price-table-heading" className="space-y-4">
              <h2 id="price-table-heading" className="text-xl font-bold text-gray-900">
                Configuration-wise Nikoo Homes 10 prices
              </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-left">
                <thead>
                  <tr className="bg-gray-100">
                    <th scope="col" className="border border-gray-300 px-4 py-3">Apartment type</th>
                    <th scope="col" className="border border-gray-300 px-4 py-3">Size</th>
                    <th scope="col" className="border border-gray-300 px-4 py-3">Indicative price</th>
                  </tr>
                </thead>
                <tbody>
                  {priceData.map((item) => (
                    <tr key={item.type}>
                      <td className="border border-gray-300 px-4 py-3">{item.type}</td>
                      <td className="border border-gray-300 px-4 py-3">{item.size}</td>
                      <td className="border border-gray-300 px-4 py-3">{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              “On Request” means a current price or area has not been supplied
              here. It does not confirm that a particular apartment is
              available. Inventory and quotations can change, so confirm the
              selected unit directly with the authorized sales team.
            </p>
            </section>

            <section aria-labelledby="price-components-heading" className="space-y-4">
              <h2 id="price-components-heading" className="text-xl font-bold text-gray-900">
                What to check in the final apartment cost
              </h2>
              <p>
                The starting price is a reference point, not necessarily the
                complete amount payable to purchase a home. Before booking,
                request an itemized written cost sheet for the exact apartment.
                It should identify the quoted base price, the unit and its
                measured area, each additional charge, the payment schedule,
                and the conditions or validity period attached to any offer.
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li><strong>Apartment details:</strong> Confirm the configuration, tower, floor, unit number, orientation and applicable area measurement.</li>
                <li><strong>Price components:</strong> Ask which items are included in the base price and which are charged separately.</li>
                <li><strong>Statutory amounts:</strong> Request a breakdown of applicable taxes, stamp duty and registration costs rather than assuming they are included.</li>
                <li><strong>Other charges:</strong> Check whether parking, maintenance deposits, corpus or utility charges apply to the selected unit.</li>
                <li><strong>Payment terms:</strong> Review the <IntLink href="/payment-plan"><strong>payment plan</strong></IntLink>, booking amount, instalment milestones, due dates, late-payment terms and refund or cancellation conditions.</li>
              </ul>
              <p>
                No charge beyond the published Studio starting price is
                confirmed on this page. The final amount depends on the
                apartment-specific quotation and the applicable written sale
                terms. Have unclear charges explained before you pay or sign.
              </p>
            </section>

            <section aria-labelledby="price-factors-heading" className="space-y-4">
              <h2 id="price-factors-heading" className="text-xl font-bold text-gray-900">
                Why the quoted price can differ by apartment
              </h2>
              <p>
                A home’s total price is tied to its exact specifications, not
                just its BHK label. The unit area, floor, tower, orientation,
                availability and any current offer may affect the quotation.
                The price sheet and sale agreement should make clear which
                factors apply to the unit you are considering. Compare
                like-for-like homes using their approved layouts and area
                statements rather than estimating a price from a different
                configuration.
              </p>
              <p>
                The listed Studio price is the only starting price currently
                supplied here. There is no published per-square-foot rate or
                confirmed price for the other six configurations on this page;
                request those details directly and in writing.
              </p>
            </section>

            <section aria-labelledby="compare-apartments-heading" className="space-y-4">
              <h2 id="compare-apartments-heading" className="text-xl font-bold text-gray-900">
                Compare price with layout and location
              </h2>
              <p>
                A useful home comparison considers the complete cost alongside
                the apartment plan, practical room arrangement, daily travel
                needs and facilities. Review the{" "}
                <IntLink href="/floor-plan" className="font-semibold">configuration and floor-plan information</IntLink>,{" "}
                <IntLink href="/master-plan" className="font-semibold">master-plan details</IntLink>,{" "}
                <IntLink href="/amenities" className="font-semibold">amenities</IntLink>{" "}
                and{" "}
                <IntLink href="/location" className="font-semibold">Thanisandra location guide</IntLink>.
                These pages provide project context; the cost sheet and
                official documents determine the current unit details.
              </p>
            </section>

            <section aria-labelledby="price-checklist-heading" className="space-y-4">
              <h2 id="price-checklist-heading" className="text-xl font-bold text-gray-900">
                Buyer checklist before making a payment
              </h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Obtain the latest dated price sheet and confirm the exact unit is available.</li>
                <li>Match the quoted configuration and area to the current approved floor plan and area statement.</li>
                <li>Ask for an itemized total, payment schedule and written explanation of each additional charge.</li>
                <li>Verify project registration and disclosures through the applicable official records.</li>
                <li>Read the booking form and agreement, including cancellation, refund and possession terms, before signing.</li>
              </ol>
              <p>
                This website is an independent information resource, not an
                offer to sell or a guarantee of price or availability. Read the{" "}
                <IntLink href="/disclaimer" className="font-semibold">project disclaimer</IntLink>{" "}
                and{" "}
                <IntLink href="/contact" className="font-semibold">contact the enquiry team</IntLink>{" "}
                to request current information. Consider independent legal
                advice before making a purchase commitment.
              </p>
            </section>

            <section aria-labelledby="price-faq-heading" className="space-y-4">
              <h2 id="price-faq-heading" className="text-xl font-bold text-gray-900">
                Nikoo Homes 10 price questions
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">What is the starting price at Nikoo Homes 10?</h3>
                  <p>The supplied starting price is ₹1.45 Cr* onwards for a Studio apartment. Confirm the latest offer and complete payable amount with a current cost sheet.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Are prices available for 1, 2, 3, 3.5, 4 and 4.5 BHK homes?</h3>
                  <p>Prices and sizes for these configurations are available on request. Ask for an apartment-specific quotation and area statement.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Does the starting price include taxes and registration?</h3>
                  <p>The information here does not confirm which taxes or charges are included. Request an itemized cost sheet and verify applicable statutory costs before booking.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Can the Nikoo Homes 10 price change?</h3>
                  <p>Yes. Prices, offers and availability may change. Confirm the current quote in writing for the specific apartment before making a payment.</p>
                </div>
              </div>
            </section>

            <p>
              For information about personal details submitted through an
              enquiry, see the{" "}
              <IntLink href="/privacy-policy" className="font-semibold">privacy policy</IntLink>.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default PricePage;
