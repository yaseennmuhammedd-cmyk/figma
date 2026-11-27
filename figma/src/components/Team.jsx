export default function Team() {
  return (
    <section className="w-full bg-white px-6 py-10 md:px-[100px]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start gap-5 md:flex-row md:items-center md:gap-10">

        {/* Section Title */}
        <h2 className="flex h-[51px] w-[115px] items-center justify-center gap-[10px] rounded-[7px] bg-[#B9FF66] px-[7px] text-4xl font-medium text-black">
  Team
</h2>

        {/* Description */}
        <p className="max-w-[580px] text-sm leading-relaxed text-black">
       Meet the skilled and experienced team behind our successful digital marketing strategies
        </p>

      </div>
    </section>
  );
}