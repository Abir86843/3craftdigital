"use client";

import { useEffect, useState } from "react";

const CONSENT_KEY = "site_consent";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consentValue = window.localStorage.getItem(CONSENT_KEY);
    setVisible(!consentValue);
  }, []);

  const setConsent = (value: "granted" | "denied") => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);
    if (value === "granted") {
      window.location.reload();
    }
  };

  if (!visible) {
    return null;
  }

  return (
    <aside
      style={{
        position: "fixed",
        bottom: 16,
        left: 16,
        right: 16,
        background: "#111827",
        color: "white",
        padding: "1rem",
        borderRadius: "0.75rem"
      }}
    >
      <p>
        We use analytics cookies (Google Analytics and Meta Pixel) only after consent. You can accept or reject non-essential
        tracking.
      </p>
      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button type="button" onClick={() => setConsent("granted")}>Accept</button>
        <button type="button" onClick={() => setConsent("denied")}>Reject</button>
      </div>
    </aside>
  );
}
