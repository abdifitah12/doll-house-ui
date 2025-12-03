export default function LipsMakeup() {
  const categories = [
    { name: "Lip Plumper", image: "/l1.png", href: "#lip-plumper" },
    { name: "Lipstick", image: "/l2.png", href: "#lipstick" },
    { name: "Lip Liner", image: "/l3.png", href: "#lip-liner" },
    { name: "Lip Gloss", image: "/l4.png", href: "#lip-gloss" },
  ];

  return (
    <section section id="lips" className="bg-pink-50 py-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-0">
        
        {/* LEFT */}
        <div className="bg-white/80 border border-pink-200 rounded-l-2xl shadow p-6 md:p-7 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
            LIPS
          </h2>

          <p className="text-sm md:text-base text-gray-700 mb-6 leading-relaxed">
            Pucker up for all the color & all the feels! Discover nourishing, 
            cruelty-free lipsticks, glosses, liners, and plumpers in shades 
            for every skin tone.
          </p>

          {/* Categories (same style as Face) */}
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="flex flex-col items-center gap-1 min-w-[70px]"
              >
                <div className="h-64 w-64 rounded-lg overflow-hidden bg-white border shadow-sm flex items-center justify-center">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-42 object-contain"
                  />
                </div>

                <a
                  href={cat.href}
                  className="text-xs text-pink-600 font-semibold hover:text-pink-700"
                >
                  {cat.name}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div
          className="
            rounded-r-2xl 
            overflow-hidden 
            shadow 
            border border-pink-200 border-l-0
          "
        >
          <img
            src="/l6.png"
            alt="Lips makeup"
            className="w-full h-full object-cover object-[center_160px]"
          />
        </div>

      </div>
    </section>
  );
}
