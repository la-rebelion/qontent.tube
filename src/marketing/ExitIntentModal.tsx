// Exit-intent newsletter popup (docusaurus-marketing-kit), modeled on lr-website.
// Uncontrolled (in Root): opens once when the pointer leaves through the top of
// the viewport, with a cooldown after dismissal and never after a signup.
// Controlled: pass `open`/`onClose` to open it from a button instead.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { marketing } from "@site/marketing.config";
import NewsletterForm from "./NewsletterForm";
import styles from "./marketing.module.css";

const DISMISSED_KEY = `${marketing.prefix}-exit-intent-dismissed-at`;
const SUBSCRIBED_KEY = `${marketing.prefix}-newsletter-subscribed-at`;

type ExitIntentModalProps = {
  headline?: string;
  open?: boolean;
  onClose?: () => void;
};

export default function ExitIntentModal({
  headline,
  open: controlledOpen,
  onClose,
}: ExitIntentModalProps = {}) {
  const { newsletter } = marketing;
  const [internalOpen, setInternalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (
      isControlled ||
      !newsletter.exitIntent ||
      window.innerWidth < newsletter.minViewportWidth ||
      window.localStorage.getItem(SUBSCRIBED_KEY)
    ) {
      return undefined;
    }
    const dismissedAt = Number(window.localStorage.getItem(DISMISSED_KEY) ?? 0);
    const cooldownMs = newsletter.cooldownDays * 24 * 60 * 60 * 1000;
    if (Date.now() - dismissedAt < cooldownMs) return undefined;

    let triggered = false;
    const handler = (event: MouseEvent) => {
      // Don't stack on top of the cookie banner.
      if (triggered || event.clientY > 0) return;
      if (document.querySelector("[data-consent-banner]")) return;
      triggered = true;
      setInternalOpen(true);
    };
    document.addEventListener("mouseout", handler);
    return () => document.removeEventListener("mouseout", handler);
  }, [isControlled, newsletter]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  });

  function dismiss() {
    if (isControlled) {
      onClose?.();
      return;
    }
    window.localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    setInternalOpen(false);
  }

  function subscribed() {
    window.localStorage.setItem(SUBSCRIBED_KEY, String(Date.now()));
    dismiss();
  }

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className={styles.backdrop} role="presentation" onClick={dismiss}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-intent-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Close newsletter popup"
          onClick={dismiss}
        >
          ×
        </button>
        <span className={styles.eyebrow}>{headline ?? "Before you go"}</span>
        <h2 id="exit-intent-title">{newsletter.title}</h2>
        <p>{newsletter.description}</p>
        <NewsletterForm id="exit-intent-newsletter" onSuccess={subscribed} />
      </div>
    </div>,
    document.body,
  );
}
