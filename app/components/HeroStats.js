"use client";

/** Set by hand, shown on the home page and on /bio. Keep them up to date. */
export const SHOP_NUMBERS = [
  { value: "471", label: "purchases", icon: SolidCartIcon },
  { value: "98.9%", label: "satisfied clients", icon: SolidUsersIcon },
];

function SolidCartIcon({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3.62 3.15a1.05 1.05 0 0 0 0 2.1h1.31l1.69 8.49a3.4 3.4 0 0 0 3.33 2.73h6.58a3.4 3.4 0 0 0 3.22-2.31l1.03-3.05a2.74 2.74 0 0 0-2.6-3.61H7.28l-.47-2.35a2.5 2.5 0 0 0-2.45-2H3.62Z"
      />
      <path fill="#fff" d="M9.15 10.05h8.96l-.66 1.98a1.2 1.2 0 0 1-1.14.82H9.85a1.2 1.2 0 0 1-1.18-.96l-.37-1.84h.85Z" opacity=".2" />
      <path
        fill="currentColor"
        d="M9.18 21a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Zm7.95 0a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z"
      />
    </svg>
  );
}

function SolidUsersIcon({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 12.15a4.05 4.05 0 1 0 0-8.1 4.05 4.05 0 0 0 0 8.1Z" />
      <path
        fill="currentColor"
        d="M4.32 20.08c.58-3.62 3.64-6.38 7.68-6.38s7.1 2.76 7.68 6.38c.1.62-.38 1.17-1.01 1.17H5.33c-.63 0-1.11-.55-1.01-1.17Z"
      />
      <path
        fill="currentColor"
        d="M18.05 12.2a2.92 2.92 0 1 0-1.74-5.26 5.58 5.58 0 0 1-.42 4.7c.62.36 1.36.56 2.16.56Zm-12.1 0c.8 0 1.54-.2 2.16-.56a5.58 5.58 0 0 1-.42-4.7 2.92 2.92 0 1 0-1.74 5.26Z"
        opacity=".48"
      />
      <circle cx="18.8" cy="5.25" r="2.15" fill="#29ff91" />
      <circle cx="18.8" cy="5.25" r=".85" fill="#07130d" opacity=".35" />
    </svg>
  );
}

export default function HeroStats({ className = "" }) {
  return (
    <section className={`hero-stats-section ${className}`.trim()} aria-label="peak-cheats.com stats">
      <div className={className ? undefined : "container"}>
        <div className="hero-stats-panel" data-reveal-group data-reveal-base="70">
          {SHOP_NUMBERS.map(({ value, label, icon: Icon }) => (
            <div className="hero-stat-item" key={label}>
              <div className="hero-stat-icon">
                <Icon />
              </div>
              <div>
                <strong className="hero-stat-value">{value}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
