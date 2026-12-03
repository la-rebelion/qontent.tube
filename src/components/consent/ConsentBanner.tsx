import Link from "@docusaurus/Link";
import { useEffect, useState } from "react";
import {
  hasGlobalPrivacyControl,
  loadRedditPixel,
  OPEN_CONSENT_EVENT,
  readConsent,
  saveConsent,
} from "@site/src/lib/consent";
import styles from "./ConsentBanner.module.css";

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    setGpc(hasGlobalPrivacyControl());
    const stored = readConsent();
    if (stored) {
      setAnalytics(stored.analytics);
      setMarketing(stored.marketing);
      if (stored.marketing) loadRedditPixel();
    } else {
      setOpen(true);
    }
    const reopen = () => {
      setCustomizing(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const decide = (choice: { analytics: boolean; marketing: boolean }) => {
    saveConsent(choice);
    setAnalytics(choice.analytics);
    setMarketing(choice.marketing);
    setCustomizing(false);
    setOpen(false);
  };

  return (
    <section
      className={styles.banner}
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
    >
      <p className={styles.text}>
        We use cookies to measure site traffic (Google Analytics) and the
        results of our ads (Reddit). Nothing is set until you choose. See our{" "}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>
      {gpc && (
        <p className={styles.text}>
          Your browser sends a Global Privacy Control signal, so advertising
          stays off.
        </p>
      )}
      {customizing && (
        <div className={styles.options}>
          <label>
            <input type="checkbox" checked disabled /> Essential (always on)
          </label>
          <label>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
            />{" "}
            Analytics
          </label>
          <label>
            <input
              type="checkbox"
              checked={marketing && !gpc}
              disabled={gpc}
              onChange={(e) => setMarketing(e.target.checked)}
            />{" "}
            Advertising
          </label>
        </div>
      )}
      <div className={styles.actions}>
        <button
          type="button"
          className="button button--secondary button--sm"
          onClick={() => decide({ analytics: false, marketing: false })}
        >
          Reject all
        </button>
        {customizing ? (
          <button
            type="button"
            className="button button--secondary button--sm"
            onClick={() => decide({ analytics, marketing })}
          >
            Save choices
          </button>
        ) : (
          <button
            type="button"
            className="button button--secondary button--sm"
            onClick={() => setCustomizing(true)}
          >
            Customize
          </button>
        )}
        <button
          type="button"
          className="button button--primary button--sm"
          onClick={() => decide({ analytics: true, marketing: true })}
        >
          Accept all
        </button>
      </div>
    </section>
  );
}
