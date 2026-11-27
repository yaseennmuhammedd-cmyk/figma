import heroImage from "../assets/Hero1.png";

export default function Hero() {
  return (
    <section className="w-full bg-white px-6 py-12 md:px-[100px] lg:h-[515px] lg:py-0">

      <div className="mx-auto flex h-full w-full max-w-[1240px] items-center justify-between gap-[35px]">

        {/* Left Content */}
        <div className="w-full max-w-[531px] shrink-0">

          <h1 className="text-4xl font-medium leading-tight tracking-tight text-black md:text-5xl">
            Navigating the
            <br />
            digital landscape
            <br />
            for success
          </h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-700">
            Our digital marketing agency helps businesses
            grow and succeed online through a range of
            services including SEO, PPC, social media marketing,
            and content creation.
          </p>

          <button className="mt-6 rounded-xl bg-[#191A23] px-7 py-3.5 text-sm text-white transition hover:bg-[#B9FF66] hover:text-black">
            Book a consultation
          </button>

        </div>

        {/* Right Image */}
        <div className="flex h-[481px] w-full max-w-[531px] shrink-0 items-center justify-center">

          <img
            src={heroImage}
            alt="Positivus illustration"
            className="h-full w-full object-contain"
          />

        </div>

      </div>
    </section>
  );
}