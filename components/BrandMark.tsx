type BrandMarkProps = {
  tone?: "color" | "light";
  className?: string;
};

export default function BrandMark({ tone = "color", className }: BrandMarkProps) {
  const primary = tone === "light" ? "#FBF6EF" : "#1643D4";

  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 4a16 16 0 0 0-11.3 4.7A16 16 0 0 0 4 20"
        stroke={primary}
        strokeWidth="5"
      />
      <path
        d="M20 36a16 16 0 0 0 11.3-4.7A16 16 0 0 0 36 20"
        stroke="#E1AD1B"
        strokeWidth="5"
      />
      <path d="M4 20h10M26 20h10" stroke={primary} strokeWidth="5" />
    </svg>
  );
}
