/* eslint-disable react/no-unescaped-entities */
import { IntLink } from "./SeoLinks";

export const amenitiesData = [
  { id: 1, name: "Gymnasium", image: "/images/amenities/gym.svg" },
  { id: 2, name: "Swimming Pool", image: "/images/amenities/swm.svg" },
  { id: 3, name: "Yoga Pavilion", image: "/images/amenities/yoga.svg" },
  { id: 4, name: "Video Door Phone", image: "/images/amenities/videos.svg" },
  { id: 5, name: "Kids Activity Zone", image: "/images/amenities/kids.svg" },
  { id: 6, name: "Mini Theater", image: "/images/amenities/mine.svg" },
  { id: 7, name: "Aerobics Room", image: "/images/amenities/tennis.svg" },
  { id: 8, name: "Indoor Games Room", image: "/images/amenities/chess.svg" },
  { id: 9, name: "Club House", image: "/images/amenities/disco-ball.svg" },
  { id: 10, name: "Dance/Music", image: "/images/amenities/dance.svg" },
  { id: 11, name: "24/7 CCTV Monitoring", image: "/images/amenities/cctv.svg" },
  { id: 12, name: "Jogging Track", image: "/images/amenities/jog.svg" },
  { id: 13, name: "Tennis Court", image: "/images/amenities/tennis-court.svg" },
  { id: 14, name: "Amphitheatre", image: "/images/amenities/amphitheatre.svg" },
  { id: 15, name: "EV Charging Points", image: "/images/amenities/ev-charging.svg" },
];

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="amenities-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Nikoo Homes 10 Amenities
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />

<div className="space-y-6 text-gray-800 mb-6">
  <section className="space-y-4">
    <p className="text-base leading-relaxed">
      The <IntLink href="/amenities" className="font-semibold"><strong>Nikoo Homes 10 amenities</strong></IntLink> list includes the facilities shown below for the Bhartiya City township in Thanisandra, North Bangalore. Confirm the final amenity schedule, specifications and availability with the developer.
    </p>

    <p className="text-base leading-relaxed">
      The listed amenities include a gymnasium, swimming pool, yoga pavilion, video door phone, kids activity zone, mini theater, aerobics room, indoor games room, club house, dance and music spaces, 24/7 CCTV monitoring, jogging track, tennis court, amphitheatre and EV charging points. Verify each facility's final specifications and availability in the official project documents.
    </p>
  </section>
</div>

        <ul
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 lg:gap-4"
          aria-label="Nikoo Homes 10 amenities"
        >
          {amenitiesData.map((item) => (
            <li
              key={item.id}
              className="flex flex-col items-center justify-between w-full h-[150px] lg:h-[180px] shadow-[0_4px_10px_rgba(0,0,0,0.15)] p-3 rounded-xl hover:border hover:border-gray-300 hover:shadow-md transition-all duration-300 bg-white"
            >
              <div className="w-full flex-1 flex items-center justify-center p-3 h-[60%]">
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-[90%] object-contain"
                  loading="lazy"
                 
                />
              </div>

              <p className="text-center text-sm text-gray-700 font-light leading-tight pb-1">
                {item.name}
              </p>
            </li>
          ))}
        </ul>


<div className="space-y-6 text-gray-800 mt-6">
  <section className="space-y-4">
    <h3 className="text-xl font-bold">Clubhouse &amp; Indoor Recreation</h3>

    <p className="text-base leading-relaxed">
      The clubhouse is planned as a central lifestyle facility where residents can spend time pursuing fitness, leisure and social activities. It is intended to provide indoor recreational opportunities and shared spaces for community interaction.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Grand Clubhouse:</strong> A dedicated community facility for residents to enjoy recreational activities and social gatherings.</li>
      <li><strong>Modern Gymnasium:</strong> A fitness space planned to support regular workouts and personal fitness routines.</li>
      <li><strong>Indoor Sports Facilities:</strong> Indoor sporting provisions for residents interested in recreational games and physical activities.</li>
      <li><strong>Community Interaction:</strong> Shared indoor spaces that can encourage social connections and interaction among residents.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Sports, Fitness &amp; Outdoor Activities</h3>

    <p className="text-base leading-relaxed">
      Nikoo Homes 10 incorporates indoor and outdoor sports facilities as part of its proposed lifestyle infrastructure. These recreational provisions are intended to encourage residents to remain active and enjoy leisure activities within the community.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Outdoor Sports Facilities:</strong> Dedicated provisions for outdoor sporting activities and recreational participation.</li>
      <li><strong>Indoor Sports:</strong> Facilities planned for indoor games and leisure activities.</li>
      <li><strong>Fitness Activities:</strong> The gymnasium provides residents with an opportunity to maintain regular exercise routines.</li>
      <li><strong>Outdoor Recreation:</strong> Shared outdoor areas complement the sports and fitness facilities within the development.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Children's Play Areas &amp; Family Recreation</h3>

    <p className="text-base leading-relaxed">
      The project includes dedicated children's parks designed to provide younger residents with outdoor recreational spaces. These areas are intended to encourage physical activity, play and interaction with other children in the residential community.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Children's Parks:</strong> Outdoor spaces planned for children's recreational activities.</li>
      <li><strong>Family Recreation:</strong> Common areas where families can spend leisure time together.</li>
      <li><strong>Community Environment:</strong> Shared facilities that encourage interaction between residents and families.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Green Spaces &amp; Outdoor Living</h3>

    <p className="text-base leading-relaxed">
      Outdoor areas form part of the proposed residential environment at Nikoo Homes 10. Landscaped spaces and recreational areas are intended to complement the high-rise residential towers and provide residents with opportunities to enjoy time outside their homes.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Landscaped Areas:</strong> Green spaces planned to add natural elements to the residential surroundings.</li>
      <li><strong>Open-Air Recreation:</strong> Outdoor areas that can support relaxation and informal activities.</li>
      <li><strong>Community Spaces:</strong> Shared surroundings designed to encourage everyday interaction among residents.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Convenience &amp; Residential Facilities</h3>

    <p className="text-base leading-relaxed">
      Along with recreational amenities, Nikoo Homes 10 is planned with essential residential infrastructure to support daily convenience.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Dedicated Parking:</strong> Parking provisions for residents and their vehicles.</li>
      <li><strong>Internal Access:</strong> Circulation areas connecting the residential towers with shared facilities.</li>
      <li><strong>Shared Infrastructure:</strong> Common facilities planned to support the functioning of the residential community.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">A Lifestyle Within Bhartiya City Township</h3>

    <p className="text-base leading-relaxed">
      One of the advantages of Nikoo Homes 10 is its location within the larger Bhartiya City township. Residents can benefit from the surrounding township environment, including access to Bhartiya Mall of Bengaluru, educational institutions, commercial establishments and other lifestyle destinations.
    </p>

    <p className="text-base leading-relaxed">
      This combination of residential amenities and township-level conveniences provides an integrated living environment in Thanisandra. The proposed clubhouse, gymnasium, children's parks and sports facilities further add to the everyday recreational options available within the development.
    </p>

    <p className="text-base leading-relaxed">
      Overall, <strong>Nikoo Homes 10 Amenities</strong> are planned to bring fitness, recreation and community activities together in one residential setting, making the development an option for homebuyers seeking modern apartment living in North Bangalore.
    </p>
  </section>
</div>

      </div>
    </section>
  );
}