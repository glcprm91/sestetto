/** Il simbolo di Sestetto: sei giocatori che ruotano in senso orario sotto la rete, sul campo arancio. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <path d="M0 16 V15 A15 15 0 0 1 15 0 H49 A15 15 0 0 1 64 15 V16 Z" fill="#2D5F8F" />
      <path d="M0 15 H64 V49 A15 15 0 0 1 49 64 H15 A15 15 0 0 1 0 49 Z" fill="#E2783A" />
      <rect x="10" y="7.6" width="44" height="3.4" rx="1.7" fill="#FFFFFF" />
      <path d="M20 28 H44 A11 11 0 0 1 44 50 H20 A11 11 0 0 1 20 28 Z" fill="none" stroke="#FFFFFF" strokeWidth="3.2" opacity=".85" />
      <path d="M50.4 36.8 L55 42.6 L59.6 36.8 Z" fill="#FFFFFF" />
      {[
        [20, 28],
        [32, 28],
        [44, 28],
        [20, 50],
        [32, 50],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5.4" fill="#FFFFFF" stroke="#E2783A" strokeWidth="2.2" />
      ))}
      <circle cx="44" cy="50" r="5.4" fill="#F5C518" stroke="#172033" strokeWidth="2.2" />
    </svg>
  );
}
