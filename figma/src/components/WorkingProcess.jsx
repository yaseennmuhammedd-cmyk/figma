import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    number: "02",
    title: "Research and Strategy Development",
    description:
      "We conduct detailed research about your business, competitors, and target audience. Based on our findings, we develop a customized marketing strategy to achieve your goals.",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "Our team puts the strategy into action by executing campaigns, creating content, and implementing the planned marketing activities.",
  },
  {
    number: "04",
    title: "Monitoring and Optimization",
    description:
      "We continuously monitor campaign performance, analyze results, and make improvements to maximize effectiveness and achieve better results.",
  },
  {
    number: "05",
    title: "Reporting and Communication",
    description:
      "We provide regular performance reports and updates so you can understand the progress, results, and impact of our marketing activities.",
  },
  {
    number: "06",
    title: "Continual Improvement",
    description:
      "We continuously evaluate our strategies and identify new opportunities to improve performance and support your business growth.",
  },
];

export default function WorkingProcess() {
  const [activeStep, setActiveStep] = useState(0);

  const toggleStep = (index) => {
    setActiveStep(activeStep === index ? -1 : index);
  };

  return (
    <section className="w-full bg-white px-6 pt-12 pb-6 md:px-[100px]">
      <div className="mx-auto flex w-full max-w-[1434px] flex-col gap-[30px]">

        {processSteps.map((step, index) => {
          const isOpen = activeStep === index;

          return (
            <div
              key={step.number}
              className={`group overflow-hidden rounded-[25px] border border-[#191A23] shadow-[0_4px_0_#191A23] transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_7px_0_#191A23] ${
                isOpen
                  ? "bg-[#B9FF66]"
                  : "bg-[#F3F3F3] hover:bg-[#B9FF66]/60"
              }`}
            >
              {/* Header */}
              <button
                onClick={() => toggleStep(index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left md:px-[30px]"
              >
                <div className="flex items-center gap-4 md:gap-5">

                  {/* Number */}
                  <span className="text-3xl font-medium text-black transition-transform duration-300 group-hover:translate-x-1 md:text-[30px]">
                    {step.number}
                  </span>

                  {/* Title */}
                  <h3 className="text-base font-medium text-black transition-transform duration-300 group-hover:translate-x-1 md:text-[18px]">
                    {step.title}
                  </h3>

                </div>

                {/* Plus / Minus */}
                <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border border-[#191A23] bg-[#F3F3F3] text-black transition-transform duration-300 group-hover:scale-110">
                  {isOpen ? (
                    <Minus size={20} strokeWidth={2.5} />
                  ) : (
                    <Plus size={20} strokeWidth={2.5} />
                  )}
                </span>
              </button>

              {/* Description */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mx-[30px] border-t border-[#191A23] py-5">
                    <p className="max-w-[1100px] text-[13px] leading-relaxed text-black">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}