export default function Marquee({ items, className = "", bg = "bg-cocoa", color = "text-cream" }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden py-2.5 sm:py-4 ${bg} ${color} ${className}`}>
      <div className="flex gap-6 sm:gap-12 whitespace-nowrap animate-marquee w-max">
        {row.map((it, i) => (
          <span key={i} className="flex items-center gap-6 sm:gap-12 text-xs sm:text-base md:text-xl font-display font-bold tracking-tight">
            <span>{it}</span>
            <Star />
          </span>
        ))}
      </div>
    </div>
  );
}

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-mango sm:w-[22px] sm:h-[22px]">
      <path
        d="M12 2c.4 4 1.6 5.2 5.6 5.6-4 .4-5.2 1.6-5.6 5.6-.4-4-1.6-5.2-5.6-5.6C10.4 7.2 11.6 6 12 2zm0 9c.2 2 .8 2.6 2.8 2.8-2 .2-2.6.8-2.8 2.8-.2-2-.8-2.6-2.8-2.8 2-.2 2.6-.8 2.8-2.8z"
        fill="currentColor"
      />
    </svg>
  );
}
