import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";
import card4 from "../assets/card4.png";
import card5 from "../assets/card5.png";
import card6 from "../assets/card6.png";

import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: ["Search engine", "optimization"],
    image: card1,
    bg: "bg-[#F3F3F3]",
    highlight: "bg-[#B9FF66]",
    dark: false,
  },
  {
    title: ["Pay-per-click", "advertising"],
    image: card2,
    bg: "bg-[#B9FF66]",
    highlight: "bg-white",
    dark: false,
  },
  {
    title: ["Social Media", "Marketing"],
    image: card3,
    bg: "bg-[#191A23]",
    highlight: "bg-white",
    dark: true,
  },
  {
    title: ["Email", "Marketing"],
    image: card4,
    bg: "bg-[#F3F3F3]",
    highlight: "bg-[#B9FF66]",
    dark: false,
  },
  {
    title: ["Content", "Creation"],
    image: card5,
    bg: "bg-[#B9FF66]",
    highlight: "bg-white",
    dark: false,
  },
  {
    title: ["Analytics and", "Tracking"],
    image: card6,
    bg: "bg-[#191A23]",
    highlight: "bg-[#B9FF66]",
    dark: true,
  },
];

export default function ServicesCards() {
  return (
    <section className="w-full bg-white px-6 py-10 md:px-[100px]">
      <div className="mx-auto grid min-h-[1010px] max-w-[1240px] grid-cols-1 content-start gap-[40px] md:grid-cols-2">

        {services.map((service, index) => (
          <div
            key={index}
            className={`group flex h-[310px] items-center justify-between gap-5 rounded-[30px] border border-[#191A23] px-6 py-8 shadow-[0_5px_0_#191A23] transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_12px_0_#191A23] md:px-10 ${service.bg}`}
          >
            {/* Left Content */}
            <div className="flex h-full w-1/2 flex-col justify-between">

              {/* Heading */}
              <h3
                className={`text-xl font-medium leading-tight transition-transform duration-300 group-hover:translate-x-1 md:text-2xl ${
                  index === 2 || index === 5
                    ? "text-black"
                    : service.dark
                    ? "text-white"
                    : "text-black"
                }`}
              >
                {service.title.map((line, i) => (
                  <span
                    key={i}
                    className={`mb-1 block w-fit rounded-[4px] px-1.5 ${service.highlight}`}
                  >
                    {line}
                  </span>
                ))}
              </h3>

              {/* Learn More */}
              <a
                href="#"
                className={`flex w-fit items-center gap-3 text-sm font-medium transition-all duration-300 hover:gap-5 ${
                  service.dark ? "text-white" : "text-black"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
                    service.dark
                      ? "bg-white text-black"
                      : "bg-[#191A23] text-[#B9FF66]"
                  }`}
                >
                  <ArrowUpRight size={23} />
                </span>

                Learn more
              </a>
            </div>

            {/* Right Image */}
            <div className="flex h-full w-1/2 items-center justify-center overflow-hidden">
              <img
                src={service.image}
                alt={service.title.join(" ")}
                className="h-auto max-h-[200px] w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}