// Cookie consent banner (docusaurus-marketing-kit). Mounted once in Root.
// Reopen it from anywhere with a link to "#cookie-settings", any element with
// a data-cookie-settings attribute, or window.dispatchEvent(new Event(OPEN_CONSENT_EVENT)).
import Link from "@docusaurus/Link";
import { useEffect, useState } from "react";
import { marketing } from "@site/marketing.config";
import {
  applyStoredConsent,
  hasGlobalPrivacyControl,
  OPEN_CONSENT_EVENT,
  saveConsent,
} from "./consent";
import styles from "./ConsentBanner.module.css";

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    setGpc(hasGlobalPrivacyControl());
    const stored = applyStoredConsent();
    if (stored) {
      setAnalytics(stored.analytics);
      setAdvertising(stored.marketing);
    } else {
      setOpen(true);
    }
    const reopen = () => {
      setCustomizing(true);
      setOpen(true);
    };
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest(
        'a[href$="#cookie-settings"], [data-cookie-settings]',
      );
      if (!target) return;
      event.preventDefault();
      reopen();
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!open) return null;

  const decide = (choice: { analytics: boolean; marketing: boolean }) => {
    saveConsent(choice);
    setAnalytics(choice.analytics);
    setAdvertising(choice.marketing);
    setCustomizing(false);
    setOpen(false);
  };

  return (
    <section
      className={styles.banner}
      data-consent-banner
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
    >
      <p className={styles.text}>
        We use cookies to measure site traffic and the results of our ads.
        Nothing optional is set until you choose. See our{" "}
        <Link to={marketing.consent.privacyUrl}>Privacy Policy</Link>.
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
              checked={advertising && !gpc}
              disabled={gpc}
              onChange={(e) => setAdvertising(e.target.checked)}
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
            onClick={() => decide({ analytics, marketing: advertising })}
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
