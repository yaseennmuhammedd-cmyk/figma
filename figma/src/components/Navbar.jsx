import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/Logo.png";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "About us",
    "Services",
    "Use Cases",
    "Pricing",
    "Blog",
  ];

  return (
    <nav className="w-full bg-white px-6 py-5 md:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Logo */}
     {/* Logo */}
<a href="/" className="flex items-center">
  <img
    src={logo}
    alt="Positivus"
    className="w-40 h-auto object-contain"
  />
</a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-black transition hover:text-gray-500"
            >
              {link}
            </a>
          ))}

          <button className="rounded-xl border border-black px-6 py-3 transition hover:bg-black hover:text-white">
            Request a quote
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mt-6 flex flex-col gap-5 border-t pt-6 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              onClick={() => setMenuOpen(false)}
              className="text-black hover:text-gray-500"
            >
              {link}
            </a>
          ))}

          <button className="rounded-xl border border-black px-6 py-3">
            Request a quote
          </button>
        </div>
      )}
    </nav>
  );
}