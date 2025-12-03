const products = [
  {
    name: "Glow Perfect Foundation",
    price: "$29.00",
    tag: "Bestseller",
    image: "/b1.png",   // from public/
  },
  {
    name: "Afro Beauty Palette",
    price: "$35.00",
    tag: "Most Loved",
    image: "/b2.png",
  },
  {
    name: "Luxe Lip Collection",
    price: "$24.00",
    tag: "Customer Favorite",
    image: "/b3.png",
  },
];

export default function Bestsellers() {
  return (
    <section id="bestsellers" className="max-w-6xl mx-auto px-4 md:px-6 pb-16">
      <h2 className="text-center text-2xl md:text-3xl font-semibold mb-8 text-pink-800">
        BESTSELLERS
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p) => (
          <article
            key={p.name}
            className="bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition"
          >
            {/* product image */}
            <img
              src={p.image}
              alt={p.name}
              className="h-48 w-full object-cover"
            />

            {/* text content */}
            <div className="p-5 flex flex-col items-center text-center gap-1">
              <p className="text-xs uppercase tracking-wide text-pink-600">
                {p.tag}
              </p>
              <h3 className="font-semibold text-sm md:text-base text-slate-800">
                {p.name}
              </h3>
              <p className="font-semibold text-slate-900">{p.price}</p>

              <button className="mt-3 text-sm rounded-full border border-pink-600 px-5 py-2 font-medium text-pink-600 hover:bg-pink-600 hover:text-white transition">
                Add to Bag
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
     
  );
}
