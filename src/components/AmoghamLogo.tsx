interface AmoghamLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
  showTagline?: boolean;
}

const sizes = {
  sm: { width: 120, height: 40 },
  md: { width: 160, height: 54 },
  lg: { width: 240, height: 80 },
};

const AmoghamLogo = ({ className = "", size = "md", variant = "light", showTagline = false }: AmoghamLogoProps) => {
  const { width, height } = sizes[size];
  const mainColor = variant === "light" ? "hsl(var(--primary-foreground))" : "hsl(var(--foreground))";
  const accentColor = "hsl(var(--leaf-green))";
  const goldColor = "hsl(var(--warm-gold))";

  return (
    <svg
      viewBox="0 0 240 80"
      width={width}
      height={height}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Decorative leaf vine on the A */}
      <g transform="translate(18, 8)">
        {/* Left leaf cluster */}
        <ellipse cx="8" cy="18" rx="5" ry="9" transform="rotate(-40, 8, 18)" fill={accentColor} opacity="0.7" />
        <ellipse cx="4" cy="26" rx="4" ry="7" transform="rotate(-55, 4, 26)" fill={accentColor} opacity="0.5" />
        {/* Vine stem curving over */}
        <path
          d="M10 30 Q 6 18, 16 8 Q 24 0, 34 4 Q 40 6, 42 12"
          fill="none"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* Top leaves */}
        <ellipse cx="30" cy="4" rx="6" ry="3.5" transform="rotate(-15, 30, 4)" fill={accentColor} opacity="0.6" />
        <ellipse cx="38" cy="8" rx="5" ry="3" transform="rotate(10, 38, 8)" fill={accentColor} opacity="0.5" />
        {/* Small dot berries */}
        <circle cx="22" cy="6" r="1.5" fill={goldColor} opacity="0.7" />
        <circle cx="26" cy="3" r="1.2" fill={goldColor} opacity="0.5" />
      </g>

      {/* Stylized "A" - elegant calligraphic style */}
      <text
        x="14"
        y="56"
        fontFamily="'Playfair Display', serif"
        fontSize="52"
        fontWeight="700"
        fontStyle="italic"
        fill={mainColor}
        letterSpacing="-1"
      >
        A
      </text>

      {/* "mogham" in elegant script */}
      <text
        x="48"
        y="53"
        fontFamily="'Playfair Display', serif"
        fontSize="36"
        fontWeight="500"
        fill={mainColor}
        letterSpacing="1.5"
      >
        mogham
      </text>

      {/* Tagline */}
      {showTagline && (
        <text
          x="120"
          y="73"
          fontFamily="'DM Sans', sans-serif"
          fontSize="8"
          fontWeight="400"
          fill={mainColor}
          opacity="0.6"
          textAnchor="middle"
          letterSpacing="3"
        >
          WHERE FOOD MEETS TRADITION
        </text>
      )}
    </svg>
  );
};

export default AmoghamLogo;
