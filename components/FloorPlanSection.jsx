/* eslint-disable react/no-unescaped-entities */
import { IntLink } from "./SeoLinks";

import FloorPlanClient from "./FloorPlanClient";

const floorPlans = [
  {
    id: 1,
    label: "2 BHK Floor Plan",
    image: "./images/floorplans/2bhk.webp",
    alt: "Nikoo Homes 10 2 BHK floor plan",
  },
  {
    id: 2,
    label: "2.5 BHK Floor Plan",
    image: "./images/floorplans/2.5bhk.webp",
    alt: "Nikoo Homes 10 2.5 BHK floor plan",
  },
  {
    id: 3,
    label: "3 BHK Floor Plan",
    image: "./images/floorplans/3bhk.webp",
    alt: "Nikoo Homes 10 3 BHK floor plan",
  },
  {
    id: 4,
    label: "4 BHK Floor Plan",
    image: "./images/floorplans/4bhk.webp",
    alt: "Nikoo Homes 10 4 BHK floor plan",
  },
];

export default function FloorPlanSection() {
  return (
    <section
      id="floor-plan"
      aria-labelledby="floor-plan-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="floor-plan-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Floor Plan
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        

<div className="space-y-6 text-gray-800 mb-6">
  <section className="space-y-4">
    <p className="text-base leading-relaxed">
      The <IntLink href="/floor-plan" className="font-semibold"><strong>Nikoo Homes 10 floor plans</strong></IntLink> cover the proposed 2, 2.5, 3 and 4 BHK apartments within Bhartiya City township in Thanisandra, North Bangalore. The residential development is described as approximately 8 acres with four towers and a stated structure of G+35 floors.
    </p>

    <p className="text-base leading-relaxed">
      The apartment configurations are designed to accommodate different family requirements, from compact residential arrangements to larger homes with additional living space. Each residence is planned with two balconies and bay windows, adding outdoor access and opportunities for natural light within the living spaces.
    </p>

    <p className="text-base leading-relaxed">
      Detailed apartment dimensions, room-wise measurements and individual floor plan drawings are currently available on request. Buyers can enquire about the latest layouts to compare the available configurations and identify a home that suits their space requirements.
    </p>
  </section>
</div>
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          aria-label="Nikoo Homes 10 floor plans"
        >
          {floorPlans.map((plan) => (
            <li
              key={plan.id}
              className="rounded overflow-hidden border border-gray-200 shadow-sm cursor-pointer"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={plan.image}
                  alt={plan.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

                <FloorPlanClient plan={plan} />
              </div>

              <div className="bg-primary text-white text-center font-semibold text-base md:text-lg py-3 px-4">
                {plan.label}
              </div>
            </li>
          ))}
        </ul>


<div className="space-y-6 text-gray-800 mt-6">
  <section className="space-y-4">
    <h3 className="text-xl font-bold">Nikoo Homes 10 Apartment Configurations</h3>

    <p className="text-base leading-relaxed">
      The project offers four residential configurations, with different layouts intended for varying household sizes and lifestyle preferences.
    </p>

    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-3 font-bold">Apartment Type</th>
            <th className="border border-gray-300 px-4 py-3 font-bold">Layout</th>
            <th className="border border-gray-300 px-4 py-3 font-bold">Size</th>
            <th className="border border-gray-300 px-4 py-3 font-bold">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-3">2 BHK</td>
            <td className="border border-gray-300 px-4 py-3">2 Bedrooms, Hall &amp; Kitchen</td>
            <td className="border border-gray-300 px-4 py-3">On Request</td>
            <td className="border border-gray-300 px-4 py-3">₹1.45 Cr* onwards</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-3">2.5 BHK</td>
            <td className="border border-gray-300 px-4 py-3">2 Bedrooms, Additional Half Room, Hall &amp; Kitchen</td>
            <td className="border border-gray-300 px-4 py-3">On Request</td>
            <td className="border border-gray-300 px-4 py-3">On Request</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-3">3 BHK</td>
            <td className="border border-gray-300 px-4 py-3">3 Bedrooms, Hall &amp; Kitchen</td>
            <td className="border border-gray-300 px-4 py-3">On Request</td>
            <td className="border border-gray-300 px-4 py-3">On Request</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-3">4 BHK</td>
            <td className="border border-gray-300 px-4 py-3">4 Bedrooms, Hall &amp; Kitchen</td>
            <td className="border border-gray-300 px-4 py-3">On Request</td>
            <td className="border border-gray-300 px-4 py-3">On Request</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Understanding the Nikoo Homes 10 Floor Plans</h3>

    <h3 className="text-xl font-bold">2 BHK Floor Plan</h3>

    <p className="text-base leading-relaxed">
      The 2 BHK apartments are suitable for couples, small families and buyers looking for a practical residential arrangement. The configuration includes two bedrooms, a living area, kitchen and supporting spaces. With two balconies and bay windows, the homes are planned to incorporate additional openings and outdoor access.
    </p>

    <h3 className="text-xl font-bold">2.5 BHK Floor Plan</h3>

    <p className="text-base leading-relaxed">
      The 2.5 BHK configuration offers an additional half-room alongside two regular bedrooms. This extra space can be useful for a home office, study room, children's activity area or additional storage, depending on the final layout and room dimensions.
    </p>

    <h3 className="text-xl font-bold">3 BHK Floor Plan</h3>

    <p className="text-base leading-relaxed">
      The 3 BHK apartments provide three separate bedrooms along with common living and dining areas and a kitchen. This configuration can accommodate families requiring additional private rooms while retaining shared spaces for everyday family activities.
    </p>

    <h3 className="text-xl font-bold">4 BHK Floor Plan</h3>

    <p className="text-base leading-relaxed">
      The 4 BHK configuration is intended for larger households seeking additional bedroom space and greater flexibility in arranging their homes. With four bedrooms, the layout can offer scope for guest accommodation, a dedicated workspace or other household requirements, subject to the final architectural plan.
    </p>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Key Design Features of the Apartments</h3>

    <p className="text-base leading-relaxed">
      The residential layouts incorporate certain architectural features intended to improve the everyday usability of the homes.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Two Balconies:</strong> Each home is planned with two balconies, providing additional outdoor areas for relaxation and everyday use.</li>
      <li><strong>Bay Windows:</strong> The apartments feature bay windows, adding architectural character and allowing natural light into interior spaces.</li>
      <li><strong>Multiple Configurations:</strong> Buyers can choose from 2, 2.5, 3 and 4 BHK layouts based on their space requirements.</li>
      <li><strong>High-Rise Residential Planning:</strong> Four towers with a G+35 structure accommodate the project's residential inventory.</li>
      <li><strong>Functional Living Spaces:</strong> The different configurations provide dedicated bedroom areas alongside shared living and kitchen spaces.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Nikoo Homes 10 Floor Plan &amp; Size Details</h3>

    <p className="text-base leading-relaxed">
      The exact super built-up areas, carpet areas and room dimensions for the individual apartment configurations have not yet been provided. Buyers should request the latest floor plan drawings and area specifications before selecting a particular unit.
    </p>

    <p className="text-base leading-relaxed">
      The detailed drawings will help evaluate:
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li>Bedroom dimensions and furniture placement</li>
      <li>Living and dining area proportions</li>
      <li>Kitchen arrangement and utility provisions</li>
      <li>Balcony dimensions and accessibility</li>
      <li>Bathroom locations and internal circulation</li>
      <li>Overall apartment orientation and usable space</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">How to Choose the Right Apartment Configuration?</h3>

    <p className="text-base leading-relaxed">
      Selecting the right apartment depends on household size, lifestyle preferences and future space requirements.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>2 BHK:</strong> Suitable for couples, small families and buyers seeking a two-bedroom home.</li>
      <li><strong>2.5 BHK:</strong> Worth considering for households that need an additional study or flexible-use room.</li>
      <li><strong>3 BHK:</strong> A practical option for families requiring three separate bedrooms.</li>
      <li><strong>4 BHK:</strong> Suitable for larger families looking for additional private and shared living space.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Download Nikoo Homes 10 Floor Plan</h3>

    <p className="text-base leading-relaxed">
      The <strong>Nikoo Homes 10 Floor Plan PDF</strong> can help prospective buyers understand the apartment layouts, room arrangements and available configurations before making a booking decision. Interested buyers can request the latest floor plan drawings, apartment dimensions and tower-wise layout details.
    </p>

    <p className="text-base leading-relaxed">
      Reviewing the floor plan alongside the master plan and price list can help buyers compare apartment options and assess the overall suitability of the property.
    </p>
  </section>
</div>

      </div>
    </section>
  );
}