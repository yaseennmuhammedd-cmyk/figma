import { ArrowUpRight } from "lucide-react";

const cases = [
  {
    description:
      "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
  },
  {
    description:
      "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
  },
  {
    description:
      "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
  },
];

export default function Case() {
  return (
    <section className="w-full bg-white px-6 py-10 md:px-[100px]">
      <div className="mx-auto flex min-h-[326px] w-full max-w-[1234px] flex-col justify-between gap-8 rounded-[45px] bg-[#191A23] px-8 py-10 md:h-[326px] md:flex-row md:gap-[64px] md:px-[60px] md:py-[70px]">

        {cases.map((item, index) => (
          <div
            key={index}
            className={`flex flex-1 flex-col justify-between gap-5 ${
              index !== 2
                ? "border-b border-white/60 pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-6"
                : ""
            }`}
          >
            <p className="text-[14px] leading-[1.4] text-white">
              {item.description}
            </p>

            <a
              href="#"
              className="group flex w-fit items-center gap-2 text-sm font-medium text-[#B9FF66] transition-all duration-300 hover:gap-4"
            >
              Learn more

              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </a>
          </div>
        ))}

      </div>
    </section>
  );
}