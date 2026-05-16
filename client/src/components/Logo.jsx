export default function Logo({ className = "h-12 w-auto", inverted = false }) {
  const stroke = inverted ? "#FFF7EC" : "#3B1F1A";
  const fill = inverted ? "#3B1F1A" : "#FFD166";
  return (
    <svg viewBox="0 0 140 80" xmlns="http://www.w3.org/2000/svg" className={className}>
      <g>
        {/* Cake silhouette as the dot of "i" */}
        <circle cx="70" cy="14" r="12" fill={fill} />
        <path d="M62 16 Q70 8 78 16 L78 22 L62 22 Z" fill={stroke} opacity="0.85" />
        <circle cx="70" cy="6" r="2" fill="#E0345A" />
      </g>
      <text
        x="70"
        y="58"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontWeight="900"
        fontSize="26"
        fill={stroke}
        letterSpacing="-1"
      >
        taste us
      </text>
      <text
        x="70"
        y="73"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="7"
        fill={stroke}
        letterSpacing="3"
      >
        GUNTUR · EST 1998
      </text>
    </svg>
  );
}
