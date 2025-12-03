export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-200 via-pink-300 to-pink-100 py-16">
      {/* Decorative border box */}
      <div className="relative max-w-7xl mx-auto px-4 md:px-10 py-10 border-4 border-pink-500 rounded-[40px] shadow-xl bg-gradient-to-br from-pink-200/60 to-pink-100/60 backdrop-blur-sm">

        {/* Floating cosmetic images */}
        <img src="/p1.png" className="absolute -top-10 -left-10 w-40 rotate-12" />
         <img src="/p3.png" className="absolute -bottom-10 left-10 w-36 -rotate-6" />
 
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">

          {/* LEFT: Black glowing heart */}
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="w-56 h-56 bg-black rounded-full flex items-center justify-center shadow-[0_0_40px_10px_rgba(255,0,128,0.5)]">
                <p className="text-white text-3xl font-display font-bold text-center">
                  DOLL <br /> HOUSE
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Text Content */}
          <div className="flex-1 text-center md:text-right space-y-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-black">
              30% OFF EVERYTHING*
            </h1>
            <p className="text-black text-lg">
              + Up to 50% Off Extreme Deals!
            </p>

            <button className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-10 py-4 rounded-md shadow-lg transition">
              SHOP NOW
            </button>

            <p className="text-xs text-black mt-2">
              *Exclusions apply. <a href="#" className="underline">Terms & Conditions</a>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
