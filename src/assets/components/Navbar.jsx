// src/assets/components/Navbar.jsx
export default function Navbar() {
  const links = [
    { label: "DOLL HOUSE", target: "home" },
    { label: "Holiday", target: null },      // no section yet
    { label: "New", target: "new" },
    { label: "Bestsellers", target: "bestsellers" },
    { label: "Face", target: "face" },
    { label: "Eyes", target: "eyes" },
    { label: "Lips", target: "lips" },
    { label: "Makeup", target: "makeup" }, 
    { label: "Travel Size", target: null },
    { label: "Discover", target: null },
  ];

  const scrollToSection = (id) => {
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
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

          {/* Icons */}
          <div className="flex items-center gap-4 text-xl">
            <button aria-label="Search">🔍</button>
            <button aria-label="Account">👤</button>
            <button aria-label="Cart">🛒</button>
          </div>
        </div>

        {/* Mobile links */}
        <nav className="lg:hidden flex gap-3 pb-3 overflow-x-auto text-xs">
          {links.map((item) => (
            <button
              key={item.label}
              onClick={() => item.target && scrollToSection(item.target)}
              className="whitespace-nowrap px-3 py-1 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
