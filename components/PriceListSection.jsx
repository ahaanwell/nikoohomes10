/* eslint-disable react/no-unescaped-entities */
import { IntLink } from "./SeoLinks";
import DownloadCostSheetActions from "./DownloadCostSheetActions";

const priceData = [
  { type: "Studio",       size: "On Request",    price: "₹1.45 Cr* onwards" },
  { type: "1 BHK",        size: "On Request",    price: "On Request" },
  { type: "2 BHK",        size: "On Request",    price: "On Request" },
  { type: "3 BHK",        size: "On Request",    price: "On Request" },
  { type: "3.5 BHK",      size: "On Request",    price: "On Request" },
  { type: "4 BHK",        size: "On Request",    price: "On Request" },
  { type: "4.5 BHK",      size: "On Request",    price: "On Request" },
];

export default function PriceListSection() {

  return (
    <section
      id="price-table"
      aria-labelledby="price-list-heading"
      className="w-full bg-white pt-14"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="price-list-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Apartment Types and Price
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />


<div className="space-y-6 text-gray-800 mb-6">
  <section className="space-y-4">
    <p className="text-base leading-relaxed">
      The <IntLink href="/price" className="font-semibold"><strong>Nikoo Homes 10 price</strong></IntLink> is listed from ₹1.45 crore onwards for Studio apartments. Located within Bhartiya City township in Thanisandra, North Bangalore, this development offers Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK configurations. The final apartment cost depends on the selected configuration, unit size, floor level, tower and applicable charges.
    </p>

    <p className="text-base leading-relaxed">
      The starting price shown is for Studio apartments. Prices for 1, 2, 3, 3.5, 4 and 4.5 BHK homes are available on request. Buyers can enquire about the <IntLink href="/offers" className="font-semibold">latest launch offers</IntLink>, apartment availability and detailed cost breakdown before making a purchase decision.
    </p>
  </section>
</div>

        <div className="flex flex-col lg:flex-row gap-0">

<div className="flex-1 overflow-x-auto">
  <table
    className="w-full text-sm md:text-base"
    role="table"
    aria-label="Apartment types and pricing"
  >
    <thead>
      <tr className="border bg-primary text-white border-gray-200">
        <th className="py-1 px-2 font-bold text-center w-1/4">Unit Type</th>
        <th className="py-1 px-2 font-bold text-center w-1/3">Size</th>
        <th className="py-1 px-2 font-bold text-center w-1/3">Price</th>
      </tr>
    </thead>
    <tbody>
      {priceData.map((row, i) => (
        <tr
          key={i}
          className="border-b border-gray-300 hover:bg-gray-50 transition"
        >
          <td className="py-2 px-2 text-center text-black">{row.type}</td>
          <td className="py-2 px-2 text-center text-black">{row.size}</td>
          <td className="py-2 px-2 text-center font-medium text-primary">
            {row.price}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
          <div className="px-4 md:px-0">
            <img 
            className="w-full"
            loading="lazy"
            src="/images/costing-details.webp" alt="Nikoo Homes 10 indicative price list and cost sheet, Thanisandra, Bangalore" />
            <DownloadCostSheetActions/>
          </div>

        </div>
        
<div className="space-y-6 text-gray-800 mt-6">
  <section className="space-y-4">
    <h3 className="text-xl font-bold">Complete Costing Details</h3>

    <p className="text-base leading-relaxed">
      The listed starting price is an indicative reference for a Studio apartment, not a confirmed final purchase amount. The total price for a selected unit may depend on its area, floor, tower, orientation, current availability and applicable additional charges.
    </p>

    <p className="text-base leading-relaxed">
      <em>Note: Prices are indicative and subject to revision by the developer. The final payable amount will be determined through the latest official cost sheet at the time of booking.</em>
    </p>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Payment Plan, Maintenance Charges and Cost Sheet Details</h3>

    <p className="text-base leading-relaxed">
      The <strong>Nikoo Homes 10 Payment Plan</strong> details have not yet been confirmed. Buyers should request the latest payment schedule to understand the booking amount, agreement instalments and subsequent payments linked to the construction progress.
    </p>

    <p className="text-base leading-relaxed">
      The payment structure and applicable milestones should be verified through the developer's written documentation before proceeding with an apartment reservation.
    </p>

    <p className="text-base leading-relaxed">
      The <strong>Nikoo Homes 10 Cost Sheet</strong> can help buyers understand the complete purchase amount beyond the advertised base price. It is advisable to request a detailed quotation covering the apartment value, statutory taxes, registration expenses, parking and other applicable charges.
    </p>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Nikoo Homes 10 Maintenance Charges</h3>

    <p className="text-base leading-relaxed">
      The <IntLink href="/maintenance-charges-monthly-and-annual-cost" className="font-semibold"><strong>Nikoo Homes 10 Maintenance Charges</strong></IntLink> have not yet been officially provided. The maintenance amount will need to be confirmed through the developer's final cost sheet or the applicable maintenance agreement.
    </p>

    <p className="text-base leading-relaxed">
      Maintenance contributions generally support the day-to-day operation and upkeep of shared residential facilities. The final charges may depend on the apartment area, maintenance arrangement and services provided within the development.
    </p>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">What Do the Maintenance Fees Cover?</h3>

    <p className="text-base leading-relaxed">
      Depending on the final maintenance agreement, residential maintenance contributions may cover the following common services:
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Clubhouse and Amenities:</strong> Cleaning, upkeep and routine maintenance of shared recreational facilities.</li>
      <li><strong>Security Services:</strong> Common-area security arrangements and surveillance systems.</li>
      <li><strong>Common Facilities:</strong> Maintenance of lifts, corridors, entrance areas and shared infrastructure.</li>
      <li><strong>Landscaping:</strong> Upkeep of children's parks, gardens and other landscaped spaces.</li>
      <li><strong>Utilities:</strong> Maintenance of common-area lighting, water systems and power backup infrastructure.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Taxes &amp; Charges</h3>

    <p className="text-base leading-relaxed">
      Apart from the apartment's basic sale price, buyers should account for applicable government taxes, statutory payments and other purchase-related expenses. The exact amount depends on the property's legal status, applicable tax rules and the final transaction value.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>GST:</strong> Applicable <IntLink href="/gst-stamp-duty-and-registration-charges" className="font-semibold">GST</IntLink>, if any, depends on the construction and occupancy status of the residential property and prevailing government regulations.</li>
      <li><strong>Stamp Duty:</strong> Payable to the Karnataka government during property registration, as per the applicable rates and rules.</li>
      <li><strong>Registration Fee:</strong> A government fee payable for registering the property sale deed in the buyer's name.</li>
      <li><strong>Property Tax:</strong> Annual tax payable to the relevant local authority after the property becomes liable for assessment.</li>
      <li><strong>Other Applicable Charges:</strong> Parking, maintenance deposits, corpus contributions and utility-related charges, wherever applicable under the final sale terms.</li>
    </ul>

    <p className="text-base leading-relaxed">
      Buyers should obtain a complete cost breakup and verify the applicable taxes and statutory charges before signing the agreement or making the final payment.
    </p>
  </section>
</div>

      </div>
    </section>
  );
}