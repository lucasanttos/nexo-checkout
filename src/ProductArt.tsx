// A arte vetorial faz parte da identidade visual do curso fictício.
export function ProductArt() {
  return (
    <svg className="product-art" viewBox="0 0 480 258" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Capa abstrata azul do curso Interface Lab">
      <defs>
        <linearGradient id="cover" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#102668" />
          <stop offset="0.55" stopColor="#234bc4" />
          <stop offset="1" stopColor="#597bff" />
        </linearGradient>
        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#b5d5ff" />
          <stop offset="0.32" stopColor="#6696ff" />
          <stop offset="0.66" stopColor="#2448c3" />
          <stop offset="1" stopColor="#142a87" />
        </linearGradient>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#b8d0ff" strokeOpacity=".15" />
        </pattern>
      </defs>
      <rect width="480" height="258" fill="url(#cover)" />
      <rect width="480" height="258" fill="url(#grid)" />
      <g transform="translate(307 130) rotate(-31)" fill="none">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => (
          <ellipse key={n} cx={n * 5 - 19} cy={n * 3 - 12} rx={91 - n * 4} ry={65 - n * 2}
            stroke="url(#ribbon)" strokeWidth="13" />
        ))}
      </g>
      <path d="M22 23h28M22 23v22M458 213v22h-28" stroke="#c9dbff" strokeWidth="1.5" fill="none" opacity=".7" />
      <text x="24" y="191" fill="#d9e5ff" fontSize="11" letterSpacing="3" fontFamily="Arial, sans-serif">NEXO / LAB</text>
      <text x="22" y="225" fill="white" fontSize="29" fontWeight="700" letterSpacing="-1.4" fontFamily="Arial, sans-serif">Interface Lab</text>
    </svg>
  )
}
