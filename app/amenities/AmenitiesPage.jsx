/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

function AmenitiesPage() {

  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Amenities"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Nikoo Homes 10 Amenities in Thanisandra
          </h1>
          <DownloadActions />
          <div className="mt-8 space-y-6 text-gray-800 leading-relaxed">
            <p>
              The <strong>Nikoo Homes 10 amenities</strong> list includes a
              gymnasium, swimming pool, yoga pavilion, video door phone, kids
              activity zone, mini theater, aerobics room, indoor games room,
              club house, dance and music spaces, 24/7 CCTV monitoring, jogging
              track, tennis court, amphitheatre and EV charging points. Confirm
              final specifications, locations and availability in the
              developer's official documents. For the full brochure and the
              surrounding <IntLink href="/thanisandra"><strong>Thanisandra neighbourhood</strong></IntLink>,
              review the <IntLink href="/download-brochure"><strong>Nikoo Homes 10 brochure</strong></IntLink>.
            </p>
            <p>
              Check the proposed facilities against the{" "}
              <IntLink href="/master-plan" className="font-semibold">master plan</IntLink>{" "}
              and read about the{" "}
              <IntLink href="/location" className="font-semibold">Thanisandra location</IntLink>.
              For regulatory status, consult{" "}
              <ExtLink href="https://rera.karnataka.gov.in/" className="font-semibold">Karnataka RERA</ExtLink>.
              External links are provided for reference and do not verify
              project-specific claims.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default AmenitiesPage;
