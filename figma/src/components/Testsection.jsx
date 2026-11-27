
import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business.",
    name: "John Smith",
    role: "Marketing Director at XYZ Corp",
  },
  {
    quote:
      "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. We highly recommend Positivus to any company looking to grow their online presence.",
    name: "Jane Doe",
    role: "CEO at ABC Company",
  },
  {
    quote:
      "Positivus helped us improve our digital marketing strategy and achieve amazing results. Their team is knowledgeable, creative, and always ready to help our business grow.",
    name: "Michael Brown",
    role: "Marketing Manager at Tech Solutions",
  },
  {
    quote:
      "The team at Positivus understands our goals and consistently delivers excellent results. Their communication and dedication have made a real difference to our business.",
    name: "Emily Johnson",
    role: "Business Owner",
  },
  {
    quote:
      "Working with Positivus has been a great experience. We have seen better engagement, more traffic, and stronger results across our marketing campaigns.",
    name: "David Wilson",
    role: "Founder at Digital Agency",
  },
];

export default function Testsection() {
  const [activeIndex, setActiveIndex] = useState(1);

  const previousSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="w-full bg-white px-6 py-10 md:px-[100px]">
      <div className="mx-auto flex h-auto min-h-[625px] w-full max-w-[1240px] flex-col justify-between overflow-hidden rounded-[45px] bg-[#191A23] py-16 md:h-[625px] md:py-[84px]">

        {/* Testimonials Slider */}
        <div className="w-full overflow-hidden">
          <div
            className="flex items-start gap-[50px] transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(50% - ${activeIndex * 650}px - 300px))`,
            }}
          >
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="w-[600px] shrink-0"
              >
                {/* Testimonial Bubble */}
                <div className="relative flex min-h-[237px] items-center rounded-[45px] border border-[#B9FF66] px-[50px] py-10">
                  <p className="text-[20px] leading-[1.4] text-white">
                    "{item.quote}"
                  </p>

                  {/* Bubble Pointer */}
                  <div className="absolute -bottom-[18px] left-[55px] h-8 w-8 rotate-45 border-b border-r border-[#B9FF66] bg-[#191A23]" />
                </div>

                {/* Customer Details */}
                <div className="mt-[48px] pl-[80px]">
                  <h3 className="text-[20px] font-medium text-[#B9FF66]">
                    {item.name}
                  </h3>

                  <p className="text-[16px] text-white">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-[100px] px-6">

          {/* Previous */}
          <button
            onClick={previousSlide}
            aria-label="Previous testimonial"
            className="text-white/50 transition-all duration-300 hover:scale-125 hover:text-[#B9FF66]"
          >
            <ArrowLeft size={28} />
          </button>

          {/* Pagination */}
          <div className="flex items-center gap-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className="transition-transform duration-300 hover:scale-125"
              >
                <Star
                  size={17}
                  fill={activeIndex === index ? "#B9FF66" : "white"}
                  stroke="none"
                />
              </button>
            ))}
          </div>

          {/* Next */}
          <button
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="text-white transition-all duration-300 hover:scale-125 hover:text-[#B9FF66]"
          >
            <ArrowRight size={28} />
          </button>

        </div>
      </div>
    </section>
  );
}
