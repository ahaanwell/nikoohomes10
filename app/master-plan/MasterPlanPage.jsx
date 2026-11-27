/* eslint-disable react/no-unescaped-entities */
import PageHero from "@/components/PageHero";
import { IntLink } from "@/components/SeoLinks";

function MasterPlanPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Master Plan"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Nikoo Homes 10 Master Plan
          </h1>
          <div className="mt-8 space-y-6 text-gray-800 leading-relaxed">
            <p>
              The available <strong>Nikoo Homes 10 master plan</strong>{" "}
              information describes an approximately <strong>8-acre</strong>{" "}
              residential development within Bhartiya City township in
              Thanisandra, North Bangalore. The project is planned with{" "}
              <strong>four towers and 580 apartments</strong>; the stated
              structure is G+35.
            </p>
            <p>
              The final sanctioned layout, tower placement, access, open areas
              and amenity locations should be checked against the developer's
              approved master plan. Do not rely on illustrative images as a
              substitute for sanctioned documents.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Site area:</strong> Approximately 8 acres</li>
              <li><strong>Planned apartments:</strong> 580</li>
              <li><strong>Towers:</strong> 4</li>
              <li><strong>Stated tower structure:</strong> Ground + 35 floors</li>
              <li><strong>Home types:</strong> 2, 2.5, 3 and 4 BHK</li>
            </ul>
            <p>
              See the{" "}
              <IntLink href="/location" className="font-semibold">Thanisandra location</IntLink>,{" "}
              <IntLink href="/amenities" className="font-semibold">planned amenities</IntLink> and{" "}
              <IntLink href="/floor-plan" className="font-semibold">apartment configurations</IntLink>.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default MasterPlanPage;
