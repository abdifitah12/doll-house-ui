// src/assets/components/Navbar.jsx
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "DOLL HOUSE", target: "home" },
    { label: "New", target: "new" },
    { label: "Bestsellers", target: "bestsellers" },
    { label: "Face", target: "face" },
    { label: "Eyes", target: "eyes" },
    { label: "Lips", target: "lips" },
    { label: "Makeup", target: "makeup" },
     
     
  ];

  const scrollToSection = (id) => {
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // close mobile menu after navigating
      setMobileOpen(false);
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-4 gap-4">
          {/* Logo -> scroll to top/hero */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2"
          >
            <div className="h-10 w-10 rounded-full border-2 border-brandGold bg-pink-100 flex items-center justify-center">
              <span className="font-display text-lg text-brandPinkDark">
                DH
              </span>
            </div>
            <span className="font-display text-xl md:text-2xl text-brandPinkDark">
              DOLL HOUSE
            </span>
          </button>

          {/* Desktop links */}
          <nav className="hidden lg:flex gap-5 text-sm">
            {links.map((item) => (
              <button
                key={item.label}
                onClick={() => item.target && scrollToSection(item.target)}
                className="hover:text-brandPinkDark transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right side: icons + mobile menu button */}
          <div className="flex items-center gap-3">
            {/* Icons (always visible) */}
            <div className="flex items-center gap-3 text-xl">
              <button aria-label="Search">🔍</button>
              <button aria-label="Account">👤</button>
              <button aria-label="Cart">🛒</button>
            </div>

            {/* Mobile hamburger (only on small screens) */}
            <button
              className="lg:hidden text-2xl"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileOpen && (
          <nav className="lg:hidden pb-3 border-t border-pink-100">
            <div className="flex flex-col gap-1 pt-3">
              {links.map((item) => (
                <button
                  key={item.label}
                  onClick={() =>
                    item.target ? scrollToSection(item.target) : null
                  }
                  className="text-left px-3 py-2 rounded-lg hover:bg-pink-50 transition-colors text-sm"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
