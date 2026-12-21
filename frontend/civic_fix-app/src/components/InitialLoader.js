"use client";
import { useEffect, useState } from "react";
import styles from "./InitialLoader.module.css";
export default function InitialLoader({ children }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      {loading && (
        <div className={styles.splashScreen}>
          <div className={styles.content}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>C</div>
              <div>
                Civic<span>Fix</span>
              </div>
            </div>

            <div className={styles.spinner}></div>

            <h2>Building Better Communities</h2>

            <p>Making every neighborhood a better place.</p>

            <div className={styles.progressTrack}>
              <div className={styles.progressBar}></div>
            </div>

            <span className={styles.footer}>
              REPORT · TRACK · IMPROVE
            </span>
          </div>
        </div>
      )}

      <div style={{ display: loading ? "none" : "block" }}>
        {children}
      </div>
    </>
  );
}
