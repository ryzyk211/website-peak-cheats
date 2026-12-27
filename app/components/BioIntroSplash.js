"use client";

import { useEffect, useState } from "react";
import { bioIntroSplash } from "../../lib/bio-data";
import styles from "./BioIntroSplash.module.css";

/** The first click on the page: browsers only play sound after one. */
export default function BioIntroSplash({ onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleProceed = () => {
    if (exiting) return;

    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 320);
  };

  return (
    <div className={`${styles.overlay} ${exiting ? styles.overlayExit : ""}`} role="dialog" aria-modal="true" aria-label="Welcome">
      <div className={`redeem-panel ${styles.gateCard} ${exiting ? styles.gateCardExit : ""}`}>
        <div className="redeem-panel-header">
          <div className={styles.headerBrand}>
            <img src={bioIntroSplash.logo} alt={bioIntroSplash.logoAlt} className={styles.headerLogo} />
            <div>
              <div className="redeem-panel-kicker">{bioIntroSplash.kicker}</div>
              <h3>{bioIntroSplash.title}</h3>
            </div>
          </div>
        </div>

        <div className="redeem-panel-body">
          <p className={styles.subtitle}>{bioIntroSplash.subtitle}</p>


          <div className="redeem-actions">
            <button
              type="button"
              className="redeem-button redeem-button-primary"
              disabled={exiting}
              onClick={handleProceed}
            >
              {bioIntroSplash.proceedLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
