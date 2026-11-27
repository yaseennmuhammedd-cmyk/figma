
import { useState } from "react";
import contactImage from "../assets/contact.png";

export default function ContactUs() {
  const [selectedOption, setSelectedOption] = useState("say-hi");

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      ...form,
      option: selectedOption,
    });

    alert("Message submitted successfully!");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="w-full bg-white px-6 py-12 md:px-[100px]">
      <div className="mx-auto flex min-h-[773px] w-full max-w-[1440px] items-center">

        {/* Contact Panel */}
        <div className="relative flex min-h-[620px] w-full items-center overflow-hidden rounded-[40px] bg-[#F3F3F3] px-6 py-12 md:px-[100px]">

          {/* Contact Form */}
          <div className="relative z-10 w-full max-w-[600px]">

            {/* Radio Buttons */}
            <div className="mb-10 flex flex-wrap items-center gap-8">

              <label className="flex cursor-pointer items-center gap-3 text-sm text-black">
                <input
                  type="radio"
                  name="contactOption"
                  value="say-hi"
                  checked={selectedOption === "say-hi"}
                  onChange={() => setSelectedOption("say-hi")}
                  className="h-5 w-5 cursor-pointer accent-[#B9FF66]"
                />
                Say Hi
              </label>

              <label className="flex cursor-pointer items-center gap-3 text-sm text-black">
                <input
                  type="radio"
                  name="contactOption"
                  value="get-a-quote"
                  checked={selectedOption === "get-a-quote"}
                  onChange={() => setSelectedOption("get-a-quote")}
                  className="h-5 w-5 cursor-pointer accent-[#B9FF66]"
                />
                Get a Quote
              </label>

            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">

              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-black">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className="h-[60px] w-full rounded-xl border border-[#191A23] bg-white px-5 text-sm text-black outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#B9FF66] focus:ring-2 focus:ring-[#B9FF66]/40"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-black">
                  Email*
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="h-[60px] w-full rounded-xl border border-[#191A23] bg-white px-5 text-sm text-black outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#B9FF66] focus:ring-2 focus:ring-[#B9FF66]/40"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-black">
                  Message*
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Message"
                  required
                  rows="6"
                  className="h-[154px] w-full resize-none rounded-xl border border-[#191A23] bg-white px-5 py-4 text-sm text-black outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#B9FF66] focus:ring-2 focus:ring-[#B9FF66]/40"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="h-[60px] w-full rounded-xl bg-[#191A23] text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B9FF66] hover:text-black hover:shadow-[0_5px_0_#191A23]"
              >
                Send Message
              </button>

            </form>
          </div>

          {/* Contact Image */}
          <div className="absolute right-[-180px] top-1/2 hidden w-[50%] -translate-y-1/2 lg:block">
            <img
              src={contactImage}
              alt="Contact illustration"
              className="h-auto w-full object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
