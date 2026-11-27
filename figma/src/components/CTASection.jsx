import ctaImage from "../assets/cta.png";

export default function CTASection() {
  return (
    <section className="w-full bg-white px-6 py-16 md:px-[100px]">
      <div className="mx-auto flex h-auto min-h-[347px] w-full max-w-[1240px] flex-col items-center justify-between gap-8 overflow-hidden rounded-[45px] bg-[#F3F3F3] px-8 py-10 md:h-[347px] md:flex-row md:gap-[275px] md:px-[60px] md:py-0">

        {/* Left Content */}
        <div className="w-full shrink-0 md:w-[450px]">
          <h2 className="mb-5 text-2xl font-semibold text-[#191A23] md:text-[30px]">
            Let's make things happen
          </h2>

          <p className="mb-6 text-sm leading-relaxed text-[#191A23]">
            Contact us today to learn more about how our digital
            marketing services can help your business grow and
            succeed online.
          </p>

          <button className="rounded-xl bg-[#191A23] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#B9FF66] hover:text-black">
            Get your free proposal
          </button>
        </div>

        {/* Right Illustration */}
        <div className="flex w-full shrink-0 items-center justify-center md:w-[300px]">
          <img
            src={ctaImage}
            alt="Let's make things happen illustration"
            className="h-auto w-full object-contain"
          />
        </div>

      </div>
    </section>
  );
}