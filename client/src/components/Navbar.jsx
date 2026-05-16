import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import Logo from "./Logo.jsx";
import { useCart } from "../context/CartContext.jsx";

const links = [
  { to: "/", label: "Home", emoji: "🏠" },
  { to: "/shop", label: "Shop", emoji: "🛍️" },
  { to: "/story", label: "Our Story", emoji: "📖" },
  { to: "/locations", label: "Visit Us", emoji: "📍" },
  { to: "/contact", label: "Contact", emoji: "💬" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();
  const mobileRef = useRef(null);

  useEffect(() => setOpen(false), [location.pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open && mobileRef.current) {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        mobileRef.current,
        { clipPath: "circle(0% at calc(100% - 40px) 32px)" },
        { clipPath: "circle(150% at calc(100% - 40px) 32px)", duration: 0.7 }
      ).fromTo(
        mobileRef.current.querySelectorAll("[data-mobile-link]"),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.5, ease: "back.out(1.4)" },
        "-=0.3"
      ).fromTo(
        "[data-mobile-footer]",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4 },
        "-=0.2"
      );
    }
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-xl border-b border-cocoa/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-16 md:h-20 flex items-center justify-between">
        {/* Mobile: hamburger */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-cocoa text-cream z-[60] relative active:scale-90 transition-transform"
        >
          <span className="block w-5 relative h-3">
            <span className={`absolute left-0 right-0 h-[2px] bg-cream transition-all duration-300 ${open ? "rotate-45 top-[5px]" : "top-0"}`} />
            <span className={`absolute left-0 right-0 h-[2px] bg-cream transition-all duration-300 ${open ? "opacity-0 scale-0" : "opacity-100 top-[5px]"}`} />
            <span className={`absolute left-0 right-0 h-[2px] bg-cream transition-all duration-300 ${open ? "-rotate-45 top-[5px]" : "top-[10px]"}`} />
          </span>
        </button>

        {/* Desktop nav left */}
        <div className="hidden md:flex items-center gap-8">
          {links.slice(0, 2).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `link-underline text-sm font-semibold tracking-wide uppercase ${
                  isActive ? "text-saffron-deep" : "text-cocoa"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Logo center */}
        <Link to="/" className="block z-[60] relative">
          <Logo className="h-9 sm:h-12 md:h-14 w-auto" />
        </Link>

        {/* Desktop nav right */}
        <div className="hidden md:flex items-center gap-8">
          {links.slice(2, 5).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `link-underline text-sm font-semibold tracking-wide uppercase ${
                  isActive ? "text-saffron-deep" : "text-cocoa"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-cocoa text-cream hover:bg-saffron-deep transition-colors z-[60] active:scale-90 transition-transform"
          aria-label={`Cart, ${totalItems} items`}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2l1.5 4h12L21 14H7" />
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
          </svg>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-deep text-white text-[9px] font-bold flex items-center justify-center pulse-glow">
              {totalItems}
            </span>
          )}
        </Link>
      </nav>

      {/* Full-screen mobile menu */}
      {open && (
        <div
          ref={mobileRef}
          className="md:hidden fixed inset-0 bg-cocoa z-50 flex flex-col pt-20 px-6 pb-8"
        >
          <ul className="flex-1 flex flex-col justify-center gap-2">
            {links.map((l, i) => (
              <li key={l.to} data-mobile-link>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `flex items-center gap-4 py-3 px-4 rounded-2xl text-3xl font-display font-black transition-colors ${
                      isActive
                        ? "text-mango bg-white/10"
                        : "text-cream hover:text-mango"
                    }`
                  }
                >
                  <span className="text-2xl">{l.emoji}</span>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div data-mobile-footer className="text-cream/60 text-xs text-center uppercase tracking-widest">
            Cake bakery · Guntur, Andhra Pradesh
          </div>
        </div>
      )}
    </header>
  );
}
