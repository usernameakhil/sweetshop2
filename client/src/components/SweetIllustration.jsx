// Pure SVG illustrations of sweets — one per category style.
// We pick a visual variant based on product id/category to keep the showcase visually rich
// without spending the image-generation budget.

export default function SweetIllustration({ product, className = "" }) {
  const variant = pickVariant(product);
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`g-${product.id}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="60%" stopColor={product.color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={product.color} />
        </radialGradient>
        <linearGradient id={`s-${product.id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Plate */}
      <ellipse cx="100" cy="155" rx="78" ry="14" fill="#000" opacity="0.08" />
      <ellipse cx="100" cy="150" rx="72" ry="10" fill="#fff" opacity="0.7" />

      {variant === "laddu" && <Laddu pid={product.id} color={product.color} />}
      {variant === "barfi" && <Barfi pid={product.id} color={product.color} />}
      {variant === "cake" && <Cake pid={product.id} color={product.color} />}
      {variant === "halwa" && <Halwa pid={product.id} color={product.color} />}
      {variant === "ariselu" && <Ariselu pid={product.id} color={product.color} />}
      {variant === "punugulu" && <Punugulu pid={product.id} color={product.color} />}
      {variant === "rekulu" && <Rekulu pid={product.id} color={product.color} />}
      {variant === "box" && <GiftBox pid={product.id} color={product.color} />}
    </svg>
  );
}

function pickVariant(p) {
  if (p.id === "p1" || p.id === "p11") return "laddu";
  if (p.id === "p2") return "rekulu";
  if (p.id === "p3" || p.id === "p10") return "barfi";
  if (p.id === "p4") return "barfi";
  if (p.id === "p5") return "halwa";
  if (p.id === "p6") return "ariselu";
  if (p.id === "p7") return "punugulu";
  if (p.id === "p8" || p.id === "p9") return "cake";
  if (p.id === "p12") return "box";
  if (p.category === "laddu") return "laddu";
  if (p.category === "cakes") return "cake";
  if (p.category === "savoury") return "punugulu";
  if (p.category === "festive") return "box";
  return "barfi";
}

function Laddu({ pid, color }) {
  return (
    <g>
      <circle cx="100" cy="100" r="55" fill={`url(#g-${pid})`} />
      {/* Boondi texture */}
      {Array.from({ length: 40 }).map((_, i) => {
        const a = (i * 360) / 40;
        const r = 30 + (i % 5) * 4;
        const x = 100 + Math.cos((a * Math.PI) / 180) * r;
        const y = 95 + Math.sin((a * Math.PI) / 180) * r;
        return <circle key={i} cx={x} cy={y} r="3.5" fill={color} opacity="0.85" />;
      })}
      <circle cx="80" cy="80" r="6" fill="#fff" opacity="0.45" />
      {/* Pistachio chip */}
      <ellipse cx="115" cy="78" rx="6" ry="3" fill="#7BAE3A" transform="rotate(20 115 78)" />
    </g>
  );
}

function Barfi({ pid, color }) {
  return (
    <g>
      <g transform="translate(100,105) rotate(45)">
        <rect x="-40" y="-40" width="80" height="80" rx="6" fill={`url(#g-${pid})`} />
        <rect x="-40" y="-40" width="80" height="80" rx="6" fill={`url(#s-${pid})`} />
      </g>
      <circle cx="100" cy="80" r="3" fill="#fff" opacity="0.8" />
      <circle cx="92" cy="86" r="2" fill="#fff" opacity="0.6" />
      <circle cx="108" cy="86" r="2" fill="#fff" opacity="0.6" />
    </g>
  );
}

function Cake({ pid, color }) {
  return (
    <g>
      {/* Bottom tier */}
      <rect x="50" y="95" width="100" height="55" rx="6" fill={`url(#g-${pid})`} />
      <rect x="50" y="95" width="100" height="10" fill="#fff" opacity="0.5" />
      {/* Drip */}
      <path d="M50 100 Q60 115 70 100 Q80 118 92 100 Q104 118 116 100 Q128 118 140 100 Q150 115 150 100 L150 95 L50 95 Z" fill="#fff" opacity="0.85" />
      {/* Top tier */}
      <rect x="72" y="65" width="56" height="32" rx="4" fill={`url(#g-${pid})`} />
      {/* Cherry */}
      <circle cx="100" cy="58" r="6" fill="#E0345A" />
      <path d="M100 52 Q104 44 110 46" stroke="#3E5B1E" strokeWidth="2" fill="none" />
      {/* Sprinkles */}
      <rect x="80" y="78" width="3" height="6" fill="#FFF" opacity="0.8" rx="1" />
      <rect x="115" y="80" width="3" height="6" fill="#FFD166" rx="1" />
      <rect x="98" y="76" width="3" height="6" fill="#7BAE3A" rx="1" />
    </g>
  );
}

function Halwa({ pid, color }) {
  return (
    <g>
      <ellipse cx="100" cy="115" rx="55" ry="32" fill={`url(#g-${pid})`} />
      <ellipse cx="100" cy="105" rx="55" ry="32" fill={color} />
      <ellipse cx="85" cy="92" rx="14" ry="6" fill="#fff" opacity="0.35" />
      {/* Cashew bits */}
      <ellipse cx="92" cy="108" rx="5" ry="3" fill="#F5E6C8" transform="rotate(20 92 108)" />
      <ellipse cx="115" cy="115" rx="5" ry="3" fill="#F5E6C8" transform="rotate(-15 115 115)" />
      <ellipse cx="100" cy="120" rx="5" ry="3" fill="#F5E6C8" transform="rotate(45 100 120)" />
    </g>
  );
}

function Ariselu({ pid, color }) {
  return (
    <g>
      <ellipse cx="100" cy="115" rx="55" ry="22" fill="#5B3A1E" />
      <ellipse cx="100" cy="108" rx="55" ry="22" fill={`url(#g-${pid})`} />
      {/* Sesame seeds */}
      {Array.from({ length: 24 }).map((_, i) => (
        <ellipse
          key={i}
          cx={60 + (i * 80) / 24 + (i % 2) * 6}
          cy={95 + (i % 3) * 6}
          rx="2"
          ry="1.2"
          fill="#F5E6C8"
          opacity="0.9"
        />
      ))}
    </g>
  );
}

function Punugulu({ pid, color }) {
  return (
    <g>
      {[
        [80, 120],
        [110, 115],
        [95, 95],
        [125, 95],
        [70, 100],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy + 2} r="16" fill={`url(#g-${pid})`} />
          <circle cx={cx - 4} cy={cy - 4} r="4" fill="#fff" opacity="0.5" />
        </g>
      ))}
      {/* Chilli */}
      <path d="M140 70 Q155 80 145 100 Q135 90 140 70 Z" fill="#C8281C" />
      <path d="M138 70 Q140 65 145 65" stroke="#3E5B1E" strokeWidth="2" fill="none" />
    </g>
  );
}

function Rekulu({ pid, color }) {
  return (
    <g>
      {/* Stacked thin layers */}
      {[0, 6, 12, 18, 24].map((dy, i) => (
        <ellipse
          key={i}
          cx={100}
          cy={90 + dy}
          rx={50 - i * 2}
          ry={6}
          fill={i % 2 === 0 ? color : "#FFF8E7"}
          opacity={0.95 - i * 0.05}
        />
      ))}
      <ellipse cx="100" cy="84" rx="50" ry="6" fill={`url(#g-${pid})`} />
      {/* Dust of sugar */}
      <circle cx="90" cy="80" r="1.5" fill="#fff" />
      <circle cx="105" cy="78" r="1.5" fill="#fff" />
      <circle cx="115" cy="82" r="1.5" fill="#fff" />
    </g>
  );
}

function GiftBox({ pid, color }) {
  return (
    <g>
      <rect x="50" y="80" width="100" height="70" rx="6" fill={`url(#g-${pid})`} />
      <rect x="50" y="80" width="100" height="18" rx="6" fill={color} />
      <rect x="92" y="80" width="16" height="70" fill="#FFD166" />
      {/* Bow */}
      <circle cx="100" cy="78" r="10" fill="#FFD166" />
      <path d="M85 70 Q100 60 115 70 Q100 80 85 70" fill="#FFB347" />
    </g>
  );
}
