"use client";

import { useEffect, useRef } from "react";
import { startSnow } from "../../lib/snow-engine";
import styles from "./Snowfall.module.css";

/** Snow falling behind the content of the page. */
export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => startSnow(canvasRef.current), []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
