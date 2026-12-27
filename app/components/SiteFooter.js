"use client";

import { ArrowRight, ArrowUpRight, Globe, Mail } from "lucide-react";
import Link from "next/link";
import { DISCORD_INVITE_URL } from "../../lib/discord";
import { SHOP_PRODUCTS } from "../../lib/shop-products";
import { useAuthUser } from "../../lib/use-auth-user";
import styles from "./SiteFooter.module.css";

const CONTACT_EMAIL = "admin@peak-cheats.com";

// `look`: how the coloured logo becomes a light one on the dark bar, see .payments in the styles.
const PAYMENTS = [
  { id: "visa", label: "Visa", look: "white" },
  { id: "mastercard", label: "Mastercard", look: "circles" },
  { id: "paypal", label: "PayPal", look: "mark", text: "PayPal" },
  { id: "googlepay", label: "Google Pay", look: "black" },
  { id: "applepay", label: "Apple Pay", look: "white" },
  { id: "usdc", label: "Crypto", look: "coin", text: "Crypto" },
];

/** The name in huge letters; the lower part lies behind the blurred bar. */
function Wordmark() {
  return (
    <svg className={styles.word} viewBox="0 0 1280 90" aria-hidden="true">
      <defs>
        <linearGradient id="footer-word" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.115" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.045" />
        </linearGradient>
      </defs>
      <text x="0" y="118" textLength="1280" lengthAdjust="spacingAndGlyphs" fill="url(#footer-word)">
        peak-cheats
      </text>
    </svg>
  );
}

function Column({ title, children }) {
  return (
    <nav className={styles.column} aria-label={title}>
      <h3>{title}</h3>
      <ul>{children}</ul>
    </nav>
  );
}

export default function SiteFooter() {
  const { user } = useAuthUser();

  return (
    <footer className={`footer ${styles.footer}`}>
      <div className={`container ${styles.top}`}>
        <div className={styles.about} data-reveal>
          <Link className={styles.logo} href="/">
            <img src="/images/peak-cheats-header.png" alt="peak-cheats.com" width={1440} height={198} />
          </Link>
          <p>
            Private cheats and spoofers, built by our own developer team, delivered instantly and backed by support around
            the clock.
          </p>
          <dl>
            <div>
              <dt>Products available</dt>
              <dd>{SHOP_PRODUCTS.length}</dd>
            </div>
            <div>
              <dt>Support, every day</dt>
              <dd>24/7</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className={`container ${styles.links}`} data-reveal>
        <nav className={`${styles.column} ${styles.products}`} aria-label="Our products">
          <h3>Our products</h3>
          <ul>
            {SHOP_PRODUCTS.map(({ slug, name, icon }) => (
              <li key={slug}>
                <Link href={`/product/${slug}`}>
                  <img src={`/images/guide-icons/${icon}.png`} alt="" width={20} height={20} loading="lazy" />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
          <a className={styles.more} href="/#home-products">
            Browse the store
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </nav>

        <Column title="Explore">
          <li>
            <a href="/#home-products">Shop</a>
          </li>
          <li>
            <Link href="/loader">Loader</Link>
          </li>
        </Column>

        <Column title="Quick links">
          <li>{user ? <Link href="/account">Dashboard</Link> : <Link href="/login">Sign in</Link>}</li>
          <li>
            <Link href="/guide">Setup guide</Link>
          </li>
          <li>
            <Link href="/windows">Windows versions</Link>
          </li>
          <li>
            <Link href="/resell-program">Reseller program</Link>
          </li>
          <li>
            <a href={DISCORD_INVITE_URL} target="_blank" rel="noreferrer">
              Discord
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </li>
        </Column>

        {/* Plain links: on /terms itself only these tell the page that the tab in the address changed. */}
        <Column title="Information">
          <li>
            <a href="/terms#rules">Terms & Conditions</a>
          </li>
          <li>
            <a href="/terms#privacy-policy">Refunds & Privacy Policy</a>
          </li>
          <li>
            <a href="/terms#dmca">DMCA Policy</a>
          </li>
        </Column>
      </div>

      <div className="container">
        <Wordmark />
      </div>

      <div className={styles.bar}>
        <div className="container">
          <p>
            <span suppressHydrationWarning>© {new Date().getFullYear()} peak-cheats.com</span>
            <span>
              <Globe size={13} aria-hidden="true" />
              USD
            </span>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Mail size={13} aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </p>
          <ul className={styles.payments} aria-label="Payment methods">
            {PAYMENTS.map(({ id, label, look, text }) => (
              <li key={id} data-look={look} title={label}>
                <img src={`/images/payment-methods/${id}.svg`} alt={text ? "" : label} />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
