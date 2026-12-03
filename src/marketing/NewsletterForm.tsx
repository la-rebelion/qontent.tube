// Newsletter signup captured by HubSpot "non-HubSpot forms" (collected forms).
// No HubSpot API: the HubSpot tracking code on the page listens for the form
// submit and creates the contact. This mirrors the La Rebelion Labs site
// (lr-website), which is proven to generate leads. Keep the markup as is:
// a real <form>, method/action attributes, and an <input type="email" name="email">.
// See references/hubspot-collected-forms.md in the skill before changing it.
import React, { startTransition, useState } from "react";
import styles from "./marketing.module.css";

type NewsletterFormProps = {
  /** Distinct id per placement: HubSpot groups submissions by form id/class. */
  id?: string;
  compact?: boolean;
  onSuccess?: () => void;
};

export default function NewsletterForm({
  id,
  compact = false,
  onSuccess,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Prevent navigation only; the submit event still reaches HubSpot's listener.
    event.preventDefault();
    setShowThankYou(true);
    setTimeout(() => {
      setShowThankYou(false);
      onSuccess?.();
      startTransition(() => setEmail(""));
    }, 3000);
  }

  if (showThankYou) {
    return (
      <div className={styles.thanks} role="status">
        <h3>Thank you for subscribing!</h3>
        <p>We'll keep you updated on the latest news and insights.</p>
      </div>
    );
  }

  return (
    <form
      id={id}
      method="POST"
      action="#"
      className={`newsletter-form ${styles.form}`}
      onSubmit={handleSubmit}
    >
      <label className={styles.field}>
        <span className={styles.srOnly}>Email address</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          required
          placeholder="you@example.com"
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <button type="submit" className="button button--primary">
        {compact ? "Subscribe" : "Join the newsletter"}
      </button>
    </form>
  );
}
