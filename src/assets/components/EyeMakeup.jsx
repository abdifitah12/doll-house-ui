export default function EyeMakeup() {
  const products = [
    {
      name: "Damn Girl! 24-Hour Mascara",
      subtitle: "Intensify, Lift & Curl",
      image: "/e1.png",
      rating: 4,
      oldPrice: "$30.00",
      newPrice: "$21.00",
      tag: "SALE",
    },
    {
      name: "Lashes Ever After: Full Size Mascara Set",
      subtitle: "Better Than Sex Mascara Duo",
      image: "/e2.png",
      rating: 5,
      oldPrice: "$39.00",
      newPrice: "$27.00",
      tag: "$58 Value",
      tagType: "value",
    },
    {
      name: "Life's A Fairytale Mini Eye Shadow Palette",
      subtitle: "Limited Edition Ethereal Eye Shadows",
      image: "/e3.png",
      rating: 2,
      oldPrice: "$29.00",
      newPrice: "$20.00",
      tag: "SALE",
    }
  ];

  return (
    <section section id="eyes" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <h2 className="text-center text-3xl md:text-4xl font-display font-bold text-gray-900 mb-10">
          EYE MAKEUP
        </h2>

        {/* Product Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {products.map((p, i) => (
            <div key={i} className="flex flex-col items-center text-center">

              {/* Tag */}
              {p.tag && (
                <div
                  className={`text-xs font-bold mb-2 ${
                    p.tagType === "value"
                      ? "text-white bg-pink-500 px-3 py-1 rounded-full"
                      : "text-pink-600"
                  }`}
                >
                  {p.tag}
                </div>
              )}

              {/* Image */}
              <div className="w-full h-64 flex items-center justify-center">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="mt-4 text-lg font-semibold text-gray-900 leading-tight">
                {p.name}
              </h3>

              {/* Subtitle */}
              <p className="text-sm text-gray-600 mb-3">{p.subtitle}</p>

              {/* Rating */}
              <div className="flex justify-center mb-1">
                {[1,2,3,4,5].map((n) => (
                  <span
                    key={n}
                    className={`text-lg ${
                      n <= p.rating ? "text-pink-600" : "text-gray-300"
                    }`}
                  >
                    ♥
                  </span>
                ))}
              </div>

              {/* Price */}
              <div className="mb-4">
                <span className="text-gray-400 line-through mr-2">{p.oldPrice}</span>
                <span className="text-pink-600 font-bold">{p.newPrice}</span>
              </div>

              {/* Button */}
              <button className="w-full max-w-xs bg-black text-white py-3 rounded-md hover:bg-gray-900 transition">
                ADD TO BAG
              </button>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
