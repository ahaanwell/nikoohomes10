/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { IntLink } from "@/components/SeoLinks";

function FloorPlanPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Floor Plan"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Nikoo Homes 10 Floor Plans and Apartment Configurations
          </h1>
          <DownloadActions />
          <div className="mt-8 space-y-6 text-gray-800 leading-relaxed">
            <p>
              <strong>Nikoo Homes 10</strong> is planned with{" "}
              <strong>2, 2.5, 3 and 4 BHK apartments</strong> at Bhartiya City,
              Thanisandra. Detailed unit sizes and approved floor plan drawings
              have not been provided here; request the latest configuration-wise
              layouts and area statements before selecting a home.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {["2 BHK", "2.5 BHK", "3 BHK", "4 BHK"].map((type) => (
                <li key={type} className="rounded-lg bg-gray-50 p-4">
                  <strong>{type} apartment</strong>
                  <p>Floor plan and size: available on request</p>
                </li>
              ))}
            </ul>
            <p>
              Verify carpet area, built-up area, room dimensions, balconies,
              orientation and the approved plan for the exact tower and unit.
              Review the{" "}
              <IntLink href="/price" className="font-semibold">latest price information</IntLink>{" "}
              and{" "}
              <IntLink href="/master-plan" className="font-semibold">master plan</IntLink>{" "}
              alongside the selected apartment drawings.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default FloorPlanPage;
