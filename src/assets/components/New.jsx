export default function Products() {
  const items = [
    {
      name: "Glow Perfect Foundation",
      price: "$29.00",
      tag: "Bestseller",
      image: "/new1.png",
    },
    {
      name: "Afro Beauty Palette",
      price: "$35.00",
      tag: "Most Loved",
      image: "/new2.png",
    },
    {
      name: "Luxe Matte Lipstick",
      price: "$18.00",
      tag: "Hot Item",
      image: "/new3.png",
    },
    {
      name: "Golden Glam Highlighter",
      price: "$22.00",
      tag: "New Arrival",
      image: "/new4.png",
    },
  ];

  return (
    <section section id="new" className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <h2 className="text-center text-3xl font-bold text-pink-700 mb-10">
           NEW PRODUCTS
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
          >
            {/* Product Image */}
            <div className="h-56 w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>

            {/* Info */}
            <div className="p-5 text-center space-y-2">
              <p className="text-xs uppercase tracking-wide text-pink-600 font-semibold">
                {item.tag}
              </p>

              <h3 className="text-lg font-bold text-gray-800">
                {item.name}
              </h3>

              <p className="text-base font-semibold text-gray-900">
                {item.price}
              </p>

              <button className="mt-3 w-full py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-full font-medium transition">
                Add to Bag
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
