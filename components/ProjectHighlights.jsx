/* eslint-disable react/no-unescaped-entities */

import {
  FaBuilding,
  FaRupeeSign,
  FaVectorSquare,
  FaDoorOpen,
  FaLayerGroup,
  FaCity,
  FaHelmetSafety,
  FaCertificate,
  FaCalendarDay,
} from "react-icons/fa6";
import { MdApartment } from "react-icons/md";

const highlights = [
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Project Type",
    value: "Apartments",
  },
  {
    icon: <FaRupeeSign className="text-3xl text-primary" />,
    label: "Studio Starting Price",
    value: "₹ 1.45 Cr* Onwards",
  },
  {
    icon: <MdApartment className="text-3xl text-primary" />,
    label: "Unit Type",
    value: "Studio, 1, 2, 3, 3.5, 4 & 4.5 BHK",
  },
  {
    icon: <FaVectorSquare className="text-3xl text-primary" />,
    label: "Unit Sizes",
    value: "On Request",
  },
  {
    icon: <FaDoorOpen className="text-3xl text-primary" />,
    label: "Project Status",
    value: "New Launch",
  },
  {
    icon: <FaLayerGroup className="text-3xl text-primary" />,
    label: "Land Area",
    value: "6.8 Acres",
  },
  {
    icon: <FaCity className="text-3xl text-primary" />,
    label: "Total Units",
    value: "580 Units",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Floor Structure",
    value: "2B + G + 24",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Total Towers",
    value: "4 Towers",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Total Blocks",
    value: "On Request",
  },
  {
    icon: <FaHelmetSafety className="text-3xl text-primary" />,
    label: "Builder",
    value: "Bhartiya City",
  },
  {
    icon: <FaCalendarDay className="text-3xl text-primary" />,
    label: "Launch Date",
    value: "Jan 2027",
  },
  {
    icon: <FaCalendarDay className="text-3xl text-primary" />,
    label: "Completion Date",
    value: "Dec 3032",
  },
  {
    icon: <FaCalendarDay className="text-3xl text-primary" />,
    label: "Possession",
    value: "3032",
  },
];

export default function ProjectHighlights() {
  return (
    <section
      id="project-highlights"
      aria-labelledby="highlights-heading"
      className="w-full bg-white pt-8 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
          <h2
          id="highlights-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Nikoo Homes 10 Project Highlights
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="Nikoo Homes 10 project highlights"
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl px-1 sm:px-5 py-3 sm:py-5 flex items-start gap-1 sm:gap-4 hover:shadow-sm transition-shadow duration-300"
            >
              <div aria-hidden="true" className="mt-1 flex-shrink-0">
                {item.icon}
              </div>

              <div>
                <p className="text-sm text-gray-500 leading-tight mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-gray-800 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
