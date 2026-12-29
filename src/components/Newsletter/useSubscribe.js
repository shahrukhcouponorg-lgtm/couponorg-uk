import { useState } from "react";

/* Apni backend API ka URL yahan daalo, jaise "/api/subscribe" */
const SUBSCRIBE_URL = "";

export function useSubscribe() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();

    if (!SUBSCRIBE_URL) {
      setStatus("error");
      setMessage("Subscription is not available yet.");
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch(SUBSCRIBE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!response.ok) throw new Error();
      setStatus("success");
      setMessage("Thanks for subscribing!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return { email, setEmail, status, message, submit };
}