import { Link } from "react-router-dom";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email.includes("@")) {
      setSent(true);
      setEmail("");
      setTimeout(() => setSent(false), 4000);
    }
  };

  return (
    <footer className="px-4 sm:px-6 lg:px-10 pb-8 sm:pb-10 pt-10 sm:pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter card */}
        <div
          className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-14 relative overflow-hidden"
          style={{ background: "linear-gradient(180deg,#FFE38C 0%, #FFC65A 50%, #FF9CA8 100%)" }}
        >
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center relative z-10">
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-cocoa leading-[1.05]">
                Sweet news,<br />straight to your inbox.
              </h2>
              <p className="mt-2 sm:mt-4 text-cocoa/75 text-xs sm:text-base max-w-md">
                Festival drops, new cake launches, kitchen stories from Brodipet — once a fortnight, never spammy.
              </p>
              <form onSubmit={submit} className="mt-4 sm:mt-8 flex border-b-2 border-cocoa max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent py-2.5 sm:py-3 placeholder:text-cocoa/50 text-cocoa outline-none text-sm sm:text-base"
                />
                <button
                  type="submit"
                  className="ml-2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-cocoa text-cream flex items-center justify-center hover:bg-saffron-deep transition-colors active:scale-90"
                  aria-label="Subscribe"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
              {sent && (
                <p className="mt-2 text-xs sm:text-sm text-cocoa font-semibold">
                  Yum! You're in. Check your inbox 🎉
                </p>
              )}
            </div>

            {/* Smiley sticker */}
            <div className="hidden md:flex justify-end">
              <svg viewBox="0 0 200 200" className="w-40 lg:w-56 h-40 lg:h-56">
                <circle cx="100" cy="100" r="80" fill="none" stroke="#3B1F1A" strokeWidth="6" />
                <path d="M70 85 Q70 70 80 70 Q90 70 90 85" fill="none" stroke="#3B1F1A" strokeWidth="6" strokeLinecap="round" />
                <path d="M110 85 Q110 70 120 70 Q130 70 130 85" fill="none" stroke="#3B1F1A" strokeWidth="6" strokeLinecap="round" />
                <path d="M65 115 Q100 150 135 115" fill="none" stroke="#3B1F1A" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 px-1">
          <p className="text-cocoa/60 text-[10px] sm:text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} Taste Us · Guntur
          </p>
          <ul className="flex flex-wrap gap-4 sm:gap-6 text-cocoa text-[10px] sm:text-xs uppercase tracking-widest font-semibold">
            <li><Link to="/" className="link-underline">Home</Link></li>
            <li><Link to="/shop" className="link-underline">Shop</Link></li>
            <li><Link to="/story" className="link-underline">Story</Link></li>
            <li><Link to="/locations" className="link-underline">Visit</Link></li>
            <li><Link to="/contact" className="link-underline">Contact</Link></li>
          </ul>
          <div className="flex items-center gap-2">
            {[
              { label: "Email", path: "M3 6l9 7 9-7M3 6h18v12H3z" },
              { label: "Instagram", path: "M3 7a4 4 0 014-4h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7zm9 2a4 4 0 100 8 4 4 0 000-8zm5-1.5a1 1 0 100-2 1 1 0 000 2z" },
              { label: "WhatsApp", path: "M20 12a8 8 0 10-14.5 4.6L4 21l4.5-1.4A8 8 0 0020 12z" },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-cocoa text-cream flex items-center justify-center hover:bg-saffron-deep transition-colors active:scale-90"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
