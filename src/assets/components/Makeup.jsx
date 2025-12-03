const makeupProducts = [
  {
    name: "Storybook Lashes: Travel Size Mascara Set",
    subtitle: "Mini Mascara Collection",
    image: "/b1.png", // put your image in public/m1.png or change this path
    rating: 5,
    reviews: 1,
    oldPrice: "$29.00",
    newPrice: "$20.00",
  },
  {
    name: "Dream A Little Dream: Blush & Lip Gloss Set",
    subtitle: "Cloud Crush Blush + Kissing Jelly Pair",
    image: "/b2.png",
    rating: 0,
    reviews: 0,
    oldPrice: "$40.00",
    newPrice: "$28.00",
  },
  {
    name: "Fairytale Crush: Blush & Highlighter Set",
    subtitle: "Limited Edition Face Palette",
    image: "/b3.png",
    rating: 0,
    reviews: 0,
    oldPrice: "$40.00",
    newPrice: "$28.00",
  },
  {
    name: "Kissing Jelly Twice Upon A Time Set",
    subtitle: "Limited Edition Lip Oil Gloss Duo",
    image: "/b1.png",
    rating: 5,
    reviews: 490,
    oldPrice: "$29.00",
    newPrice: "$20.00",
  },
];

export default function Makeup() {
  return (
    <section
      id="makeup"
      className="max-w-6xl mx-auto px-4 md:px-6 py-16 bg-white"
    >
      <h2 className="text-center text-2xl md:text-3xl font-semibold mb-10 text-pink-800">
        MAKEUP SETS
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {makeupProducts.map((p) => (
          <article
            key={p.name}
            className="flex flex-col items-center text-center"
          >
            {/* image */}
            <div className="w-full h-56 flex items-center justify-center mb-4">
              <img src={p.image} alt={p.name} className="h-full object-contain" />
            </div>

            {/* name + subtitle */}
            <h3 className="text-sm md:text-base font-semibold text-slate-900 leading-snug">
              {p.name}
            </h3>
            <p className="text-xs md:text-sm text-gray-600 mb-2">
              {p.subtitle}
            </p>

            {/* rating */}
            <div className="flex items-center justify-center gap-1 text-pink-600 text-lg mb-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={n <= p.rating ? "text-pink-600" : "text-gray-300"}
                >
                  ♥
                </span>
              ))}
              <span className="ml-1 text-xs text-gray-700">({p.reviews})</span>
            </div>

            {/* price */}
            <div className="mb-4">
              <span className="text-xs md:text-sm text-gray-500 line-through mr-2">
                {p.oldPrice}
              </span>
              <span className="text-sm md:text-base text-pink-600 font-semibold">
                {p.newPrice}
              </span>
            </div>

            {/* button */}
            <button className="w-full bg-black text-white text-xs md:text-sm font-semibold py-3 uppercase tracking-wide hover:bg-gray-900 transition">
              ADD TO BAG
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
