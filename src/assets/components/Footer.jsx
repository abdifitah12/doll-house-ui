export default function Footer() {
  return (
    <footer className="mt-16 bg-pink-50 border-t border-pink-200">
      {/* decorative inner frame */}
      <div className="border-y border-pink-200/70">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-14 grid gap-10 md:grid-cols-[2fr,1.6fr]">
          {/* LEFT SIDE: link columns + socials */}
          <div className="grid gap-8 sm:grid-cols-3 text-sm text-gray-800">
            {/* Shopping */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-3">
                SHOPPING
              </h3>
              <ul className="space-y-1">
                <li>About Us</li>
                <li>Offers</li>
                <li>AfterPay</li>
                <li>Foundation Finder</li>
                <li>International</li>
                <li>Find A Store</li>
              </ul>
            </div>

            {/* Need help */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-3">
                NEED HELP?
              </h3>
              <ul className="space-y-1">
                <li>Order Status</li>
                <li>Returns &amp; Exchanges</li>
                <li>Shipping</li>
                <li>My Account</li>
                <li>FAQ</li>
                <li>Live Chat</li>
                <li>1-855-866-3223</li>
              </ul>
            </div>

            {/* Privacy & terms + locale + socials */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] mb-3">
                  PRIVACY &amp; TERMS
                </h3>
                <ul className="space-y-1">
                  <li>Privacy Policy</li>
                  <li>Terms &amp; Conditions</li>
                  <li>Accessibility</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] mb-1">
                  UNITED STATES
                </h3>
                <p className="text-xs">| ENGLISH</p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] mb-2">
                  FOLLOW US
                </h3>
                <div className="flex gap-3">
                  {["▶", "IG", "f", "P", "T"].map((label) => (
                    <button
                      key={label}
                      className="h-8 w-8 rounded-full bg-black text-[11px] text-white flex items-center justify-center"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: email sign-up */}
          <div className="bg-pink-100/70 rounded-2xl px-6 py-8 md:px-8 md:py-9 flex flex-col justify-center">
            <h3 className="text-center md:text-left text-xl md:text-2xl font-semibold tracking-[0.18em] mb-2">
              SIGN UP FOR EMAIL UPDATES
            </h3>
            <p className="text-center md:text-left text-sm text-gray-800 mb-5">
              Get 15% off on your first purchase
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4 text-sm text-gray-700"
            >
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-300 bg-white px-4 py-3 rounded-sm text-sm outline-none focus:ring-2 focus:ring-pink-300"
              />

              <label className="flex items-start gap-2 text-xs leading-relaxed">
                <input type="checkbox" className="mt-0.5" />
                <span>
                  Sign me up to hear from Doll House. View our{" "}
                  <span className="underline">Privacy Policy</span>.
                </span>
              </label>

              <button
                type="submit"
                className="w-full bg-gray-300 text-gray-500 text-sm font-semibold py-3 rounded-sm cursor-not-allowed"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* bottom copyright bar */}
      <div className="py-4 text-center text-xs text-gray-700">
        © {new Date().getFullYear()} Doll House Cosmetics. All Rights Reserved.
      </div>
    </footer>
  );
}
