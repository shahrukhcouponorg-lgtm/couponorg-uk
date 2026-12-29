import { useState } from "react";

/* Apni subscribe API ka address yahan daalo */
const SUBSCRIBE_URL = "";

export function useFooterSubscribe() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!SUBSCRIBE_URL) {
      setMessage("Subscription is not available yet.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch(SUBSCRIBE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setEmail("");
      setMessage("Thanks for subscribing!");
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return { email, setEmail, message, busy, submit };
}