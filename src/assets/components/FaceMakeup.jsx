export default function FaceMakeup() {
  const categories = [
    { name: "Foundation", image: "/f1.png", href: "#foundation" },
    { name: "Concealer", image: "/f2.png", href: "#concealer" },
    { name: "Bronzer", image: "/f3.png", href: "#bronzer" },
    { name: "Blush", image: "/f4.png", href: "#blush" },
  ];

  return (
    <section section id="face" className="bg-pink-50 py-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-0">
        
        {/* LEFT */}
        <div className="bg-white/80 border border-pink-200 rounded-l-2xl shadow p-6 md:p-7 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
            FACE
          </h2>

          <p className="text-sm md:text-base text-gray-700 mb-6 leading-relaxed">
            Discover Doll House cruelty-free face makeup — foundations, 
            concealers, bronzers & blushes for a smooth, flawless finish.
          </p>

          {/* Categories */}
          <div className="flex flex-wrap gap-4  grid grid-cols-2 ">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="flex flex-col items-center gap-1 min-w-[70px]"
              >
                <div className=" h-64 w-64 rounded-lg overflow-hidden bg-white border shadow-sm flex items-center justify-center">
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
    src="/f5.png"
    alt="Face makeup"
    className="w-full h-full object-cover object-[center_160px]"
  />
</div>


      </div>
    </section>
  );
}
