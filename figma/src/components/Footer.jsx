
import { useState } from "react";

import footerLogo from "../assets/footer.png";
import linkedinIcon from "../assets/linkdn.png";
import facebookIcon from "../assets/fb.png";
import twitterIcon from "../assets/twitter.png";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="w-full bg-white px-6 pt-10 md:px-[100px]">

      <div className="mx-auto flex w-full max-w-[1241px] flex-col gap-[50px] rounded-t-[45px] bg-[#191A23] px-6 pt-[55px] pb-[50px] text-white md:px-[60px]">

        {/* Footer Header */}
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

          {/* Logo */}
          <a href="/" className="shrink-0">
            <img
              src={footerLogo}
              alt="Positivus"
              className="w-[180px] object-contain"
            />
          </a>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-5 text-sm">
            <a href="#about" className="underline underline-offset-4 transition-colors hover:text-[#B9FF66]">
              About us
            </a>

            <a href="#services" className="underline underline-offset-4 transition-colors hover:text-[#B9FF66]">
              Services
            </a>

            <a href="#cases" className="underline underline-offset-4 transition-colors hover:text-[#B9FF66]">
              Use Cases
            </a>

            <a href="#pricing" className="underline underline-offset-4 transition-colors hover:text-[#B9FF66]">
              Pricing
            </a>

            <a href="#blog" className="underline underline-offset-4 transition-colors hover:text-[#B9FF66]">
              Blog
            </a>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" aria-label="LinkedIn">
              <img
                src={linkedinIcon}
                alt="LinkedIn"
                className="h-8 w-8 object-contain transition-transform hover:scale-110"
              />
            </a>

            <a href="#" aria-label="Facebook">
              <img
                src={facebookIcon}
                alt="Facebook"
                className="h-8 w-8 object-contain transition-transform hover:scale-110"
              />
            </a>

            <a href="#" aria-label="Twitter">
              <img
                src={twitterIcon}
                alt="Twitter"
                className="h-8 w-8 object-contain transition-transform hover:scale-110"
              />
            </a>
          </div>

        </div>

        {/* Contact and Newsletter */}
        <div className="flex flex-col justify-between gap-10 lg:flex-row">

          {/* Contact Information */}
          <div className="flex flex-col gap-4">

            <h3 className="w-fit rounded-md bg-[#B9FF66] px-2 py-1 text-sm font-medium text-black">
              Contact us:
            </h3>

            <div className="flex flex-col gap-3 text-sm text-white">
              <p>Email: info@positivus.com</p>

              <p>Phone: 555-567-8901</p>

              <p className="max-w-[280px] leading-relaxed">
                Address: 1234 Main St
                <br />
                Moonstone City, Stardust State 12345
              </p>
            </div>

          </div>

          {/* Newsletter */}
          <div className="flex w-full max-w-[620px] items-center justify-center rounded-xl bg-[#292A32] p-6 md:p-[40px]">

            <form
              onSubmit={handleSubscribe}
              className="flex w-full flex-col gap-4 sm:flex-row"
            >
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-[55px] min-w-0 flex-1 rounded-xl border border-white bg-transparent px-5 text-sm text-white outline-none transition-all placeholder:text-white focus:border-[#B9FF66]"
              />

              <button
                type="submit"
                className="h-[55px] shrink-0 rounded-xl bg-[#B9FF66] px-8 text-sm font-medium text-black transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Subscribe to news
              </button>
            </form>

          </div>

        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/70" />

        {/* Copyright */}
        <div className="flex flex-col items-center gap-5 text-sm sm:flex-row sm:gap-10">

          <p>
            © 2023 Positivus. All Rights Reserved.
          </p>

          <a
            href="#privacy"
            className="underline underline-offset-4 transition-colors hover:text-[#B9FF66]"
          >
            Privacy Policy
          </a>

        </div>

      </div>
    </footer>
  );
}
