/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

function LocationPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Location"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Nikoo Homes 10 Location in Thanisandra, North Bangalore
          </h1>
          <DownloadActions />
          <div className="mt-8 space-y-6 text-gray-800 leading-relaxed">
            <p>
              <strong>Nikoo Homes 10</strong> is described as a residential
              development within <strong>Bhartiya City township, Thanisandra,
              North Bangalore</strong>. Nearby destinations mentioned in the
              supplied project information include Manyata Tech Park, Bhartiya
              Mall of Bengaluru, Chaman Bhartiya School and REVA University.
              Verify exact distances, access roads and travel times before
              making a decision. You can also review <IntLink href="/connectivity"><strong>Nikoo Homes 10 connectivity</strong></IntLink>
              and <IntLink href="/thanisandra"><strong>Thanisandra project information</strong></IntLink>.
            </p>
            <p>
              Check current road and public-transport conditions for trips to
              work, schools and Kempegowda International Airport. For official
              transport information, visit{" "}
              <ExtLink href="https://english.bmrc.co.in/" className="font-semibold">Bengaluru Metro Rail Corporation</ExtLink>{" "}
              and{" "}
              <ExtLink href="https://www.bengaluruairport.com/" className="font-semibold">Kempegowda International Airport</ExtLink>.
              These references do not imply a specific travel time or an
              operational metro station next to the project.
            </p>
            <p>
              Explore the{" "}
              <IntLink href="/master-plan" className="font-semibold">master plan</IntLink>,{" "}
              <IntLink href="/price" className="font-semibold">price details</IntLink> and{" "}
              <IntLink href="/floor-plan" className="font-semibold">apartment configurations</IntLink>{" "}
              for more project information.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default LocationPage;
