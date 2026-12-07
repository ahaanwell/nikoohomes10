const PROJECTS = [
  {
    name: "Nikoo Homes 10",
    location: "Bhartiya City, Thanisandra",
    status: "Verify current status",
    configurations: "Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK",
    price: "₹1.45 Cr onwards for Studio (indicative)",
    sizes: "Confirm current area statement",
    launchDate: "Jan 2027",
    completionDate: "Dec 3032",
    possession: "3032",
    rera: "Confirm current registration status",
  },
  {
    name: "Nikoo Homes 9",
    location: "KIADB Aerospace Park, Bagalur",
    status: "Pre-launch (as supplied)",
    configurations: "2, 3 and 4 BHK",
    price: "₹1.20 Cr onwards (indicative)",
    sizes: "1,165–2,500 sq. ft.",
    launchDate: "On request",
    completionDate: "On request",
    possession: "On request",
    rera: "Awaited (as supplied)",
  },
  {
    name: "Nikoo Homes 8",
    location: "Bellahalli, Thanisandra Main Road",
    status: "Launch (as supplied)",
    configurations: "2, 2.5, 3 and 4 BHK",
    price: "₹1.38 Cr onwards (indicative)",
    sizes: "1,165–3,200 sq. ft.",
    launchDate: "On request",
    completionDate: "On request",
    possession: "On request",
    rera: "PRM/KA/RERA/1251/309/PR/070526/008628",
  },
  {
    name: "Nikoo Homes 7",
    location: "Sadahalli / Devanahalli",
    status: "Launch (as supplied)",
    configurations: "2, 3 and 4 BHK",
    price: "₹1.20 Cr onwards (indicative)",
    sizes: "1,140–2,600 sq. ft.",
    launchDate: "On request",
    completionDate: "On request",
    possession: "2030 (as supplied)",
    rera: "To be announced (as supplied)",
  },
];

const COMPARISON_ROWS = [
  ["Location", "location"],
  ["Project status", "status"],
  ["Configurations", "configurations"],
  ["Indicative starting price", "price"],
  ["Unit sizes", "sizes"],
  ["Launch date", "launchDate"],
  ["Completion date", "completionDate"],
  ["Possession timeline", "possession"],
  ["RERA information", "rera"],
];

export default function NikooHomes10vs9Section() {
  return (
    <section
      id="nikoohomes10vs9"
      aria-labelledby="nikoohomes10vs9-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="nikoohomes10vs9-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Nikoo Homes 10 vs Nikoo Homes 9, 8 and 7
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />

        <div className="space-y-6 text-gray-800">
          <section className="space-y-4">
            <p className="text-base leading-relaxed">
              Nikoo Homes 7, 8, 9 and 10 are described in different North
              Bengaluru locations. Nikoo Homes 10 is associated with Bhartiya
              City in Thanisandra, while the supplied details place Nikoo Homes
              9 in Bagalur, Nikoo Homes 8 in Bellahalli and Nikoo Homes 7 in
              Sadahalli / Devanahalli. Compare the exact address, project
              documents, apartment configuration and total cost for the
              specific home you are considering.
            </p>

            <p className="text-base leading-relaxed">
              The comparison below summarizes supplied project information.
              Prices, status, RERA details and possession timelines can change;
              confirm them against current official records and documents
              before making a decision.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-left">
                <thead>
                  <tr className="bg-gray-100">
                    <th scope="col" className="border border-gray-300 px-4 py-3 font-bold">Parameter</th>
                    {PROJECTS.map((project) => (
                      <th
                        key={project.name}
                        scope="col"
                        className="border border-gray-300 px-4 py-3 font-bold"
                      >
                        {project.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map(([label, key]) => (
                    <tr key={key}>
                      <th scope="row" className="border border-gray-300 px-4 py-3 font-semibold">
                        {label}
                      </th>
                      {PROJECTS.map((project) => (
                        <td key={project.name} className="border border-gray-300 px-4 py-3">
                          {project[key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm leading-relaxed text-gray-600">
              Advertised prices are indicative and may exclude taxes,
              registration and other charges. Verify current RERA registration,
              sanctioned plans, exact unit areas, availability and written
              possession commitments with the authorized sales team.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold">Comparing location and home type</h3>
            <p className="text-base leading-relaxed">
              Nikoo Homes 10 is presented here with Studio, 1, 2, 3, 3.5, 4
              and 4.5 BHK configurations in Thanisandra. The supplied information for
              Nikoo Homes 9 lists 2, 3 and 4 BHK homes in Bagalur; Nikoo Homes 8
              lists 2, 2.5, 3 and 4 BHK homes in Bellahalli; and Nikoo Homes 7
              lists 2, 3 and 4 BHK homes in Sadahalli / Devanahalli. These
              locations and configurations are not interchangeable, so compare
              the official project address and current floor plans.
            </p>
            <p className="text-base leading-relaxed">
              Visit the relevant site and assess your commute, nearby
              facilities, construction progress and apartment specifications.
              Request a complete cost sheet and review the agreement before
              paying a booking amount.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
