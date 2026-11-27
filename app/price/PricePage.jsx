/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { IntLink } from "@/components/SeoLinks";

const priceData = [
  { type: "2 BHK", size: "Available on request", price: "₹1.45 Cr* onwards" },
  { type: "2.5 BHK", size: "Available on request", price: "Available on request" },
  { type: "3 BHK", size: "Available on request", price: "Available on request" },
  { type: "4 BHK", size: "Available on request", price: "Available on request" },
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
            Nikoo Homes 10 Price in Thanisandra
          </h1>
          <DownloadActions />
          <div className="mt-8 space-y-6 text-gray-800 leading-relaxed">
            <p>
              The indicative <strong>Nikoo Homes 10 price</strong> starts at{" "}
              <strong>₹1.45 crore onwards for a 2 BHK apartment</strong>.
              Pricing for 2.5, 3 and 4 BHK homes is available on request. Unit
              sizes and availability should be confirmed with a current
              developer cost sheet.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-left">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-3">Apartment type</th>
                    <th className="border border-gray-300 px-4 py-3">Size</th>
                    <th className="border border-gray-300 px-4 py-3">Indicative price</th>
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
              Advertised prices are indicative and may change. Ask for a written
              cost sheet showing taxes, registration, parking, payment
              milestones and any other applicable charges before booking.
            </p>
            <p>
              Compare the available{" "}
              <IntLink href="/floor-plan" className="font-semibold">floor plans</IntLink>,{" "}
              <IntLink href="/amenities" className="font-semibold">planned amenities</IntLink> and{" "}
              <IntLink href="/location" className="font-semibold">project location</IntLink>{" "}
              before deciding.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default PricePage;
