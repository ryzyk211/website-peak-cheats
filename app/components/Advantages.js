"use client";

import { Award } from "lucide-react";
import styles from "./Advantages.module.css";
import { SHOP_NUMBERS } from "./HeroStats";

// Sound bars on both sides of the headphones: [distance from the middle, half height].
const SOUND_BARS = [
  [68, 26],
  [79, 15],
  [90, 34],
  [101, 21],
  [112, 11],
  [123, 5],
];

/** Light at the top, brand violet at the bottom. Every drawing gets its own copy, sized to it. */
function Paint({ id, height }) {
  return (
    <defs>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={-height} x2="0" y2={height}>
        <stop offset="0" stopColor="#9fecff" />
        <stop offset="0.45" stopColor="#31d6ff" />
        <stop offset="1" stopColor="#227aff" />
      </linearGradient>
    </defs>
  );
}

function Rings({ radii }) {
  return (
    <g className={styles.rings}>
      {radii.map((radius) => (
        <circle key={radius} r={radius} />
      ))}
    </g>
  );
}

const BOLT = {
  d: "M10 -50L-34 9H-5L-10 50L34 -9H5Z",
  strokeWidth: 11,
  strokeLinejoin: "round",
};

function DeliveryArt() {
  return (
    <svg className={styles.art} viewBox="-200 -120 340 240" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <Paint id="advantage-bolt" height={60} />
      <Rings radii={[62, 96, 132, 172]} />
      <g className={styles.speed}>
        <path d="M-104 30L-40 4M-92 46L-34 22M-76 58L-36 41M-98 12L-52 -7" />
        <path d="M36 -18L104 -46M50 -8L96 -27M46 -42L88 -59M52 6L108 -17" />
      </g>
      <path {...BOLT} fill="url(#advantage-bolt)" stroke="url(#advantage-bolt)" />

      {/* A flash of light that runs across the bolt and never leaves its shape. */}
      <mask id="advantage-bolt-shape" maskUnits="userSpaceOnUse" x="-60" y="-70" width="120" height="140">
        <path {...BOLT} fill="#ffffff" stroke="#ffffff" />
      </mask>
      <linearGradient id="advantage-flash">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.85" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <g mask="url(#advantage-bolt-shape)">
        <rect className={styles.flash} x="-20" y="-110" width="40" height="220" fill="url(#advantage-flash)" />
      </g>
    </svg>
  );
}

function SupportArt() {
  return (
    <svg className={styles.art} viewBox="-200 -120 340 240" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <Paint id="advantage-headphones" height={52} />
      <Rings radii={[62, 96, 132, 172]} />
      <g fill="url(#advantage-headphones)">
        {SOUND_BARS.flatMap(([x, half], index) =>
          [-1, 1].map((side) => (
            <rect
              key={side * x}
              className={styles.bar}
              data-pace={(index + (side > 0 ? 1 : 0)) % 3}
              x={side * x - 1.7}
              y={-half}
              width="3.4"
              height={half * 2}
              rx="1.7"
              fillOpacity={0.85 - index * 0.14}
            />
          ))
        )}
        <rect className={styles.bar} data-pace="1" x="-19" y="-24" width="7" height="18" rx="3.5" />
        <rect className={styles.bar} data-pace="0" x="-3.5" y="-32" width="7" height="34" rx="3.5" />
        <rect className={styles.bar} data-pace="2" x="12" y="-24" width="7" height="18" rx="3.5" />
        <path d="M-50 12H-31A13 13 0 0 1 -18 25V37A13 13 0 0 1 -31 50H-35A15 15 0 0 1 -50 35Z" />
        <path d="M50 12H31A13 13 0 0 0 18 25V37A13 13 0 0 0 31 50H35A15 15 0 0 0 50 35Z" />
      </g>
      <path d="M-46 24V-4A46 46 0 0 1 46 -4V24" fill="none" stroke="url(#advantage-headphones)" strokeWidth="8" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="var(--brand-paint)" strokeWidth="2.2" strokeLinecap="round" />
      <path
        fill="var(--brand-paint)"
        fillRule="evenodd"
        d="M5.5 9.5h13A2.5 2.5 0 0 1 21 12v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 19.5V12a2.5 2.5 0 0 1 2.5-2.5ZM12 13.9a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Z"
      />
    </svg>
  );
}

function StatusIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="var(--brand-paint)" d="M12 1.8 20.6 4.9v6.4c0 5-3.4 9-8.6 10.9-5.2-1.9-8.6-5.9-8.6-10.9V4.9L12 1.8Z" />
      <path d="m8.2 12 2.7 2.7 5-5.2" fill="none" stroke="#16171d" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BanIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--brand-paint)" strokeWidth="3" aria-hidden="true">
      <circle cx="12" cy="12" r="8.9" />
      <path d="m5.8 5.8 12.4 12.4" />
    </svg>
  );
}

const DETAILS = [
  { icon: LockIcon, title: "Secure payments", text: "Choose how to pay and see your total before you confirm the order." },
  { icon: StatusIcon, title: "Live status", text: "Every product shows whether it is updated or in maintenance before you buy it." },
  {
    icon: BanIcon,
    title: "No resold bullsh*t",
    text: "Every product is private and built right here by our developer team! We care about our customers.",
  },
];

export default function Advantages() {
  return (
    <section className={`section ${styles.section}`} data-reveal-group data-reveal-base="70">
      <div className="container">
        <header className={styles.head} data-reveal>
          <h2>
            <Award size={26} strokeWidth={2.4} aria-hidden="true" />
            <span>
              Our <em>advantages</em>
            </span>
          </h2>
          <dl>
            {SHOP_NUMBERS.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className={styles.main}>
          <article data-reveal>
            <DeliveryArt />
            <h3>Instant delivery</h3>
            <p>Your key appears in your account after payment. We also send it by e-mail.</p>
          </article>
          <article data-reveal>
            <SupportArt />
            <h3>24/7 support</h3>
            <p>Get help with choosing a product, paying or getting started at any time.</p>
          </article>
        </div>

        <div className={styles.details}>
          {DETAILS.map(({ icon: Icon, title, text }) => (
            <article key={title} data-reveal>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
