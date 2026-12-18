// Le signe d'Ecom Prodige : une courbe qui monte dans un carré vert.
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" style={{ flex: "none" }}>
      <rect width="32" height="32" rx="9" fill="#0b6b3a" />
      <path d="M7 21.5c3.2 0 3.6-6.5 6.6-6.5s2.8 4 5.6 4S22 10.5 25 10.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="25" cy="10.5" r="2.2" fill="#b5f5cf" />
    </svg>
  );
}
