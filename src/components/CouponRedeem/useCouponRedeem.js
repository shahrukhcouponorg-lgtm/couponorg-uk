import { useState } from "react";

export function useCouponRedeem(brandSlug) {
  const [copied, setCopied] = useState("");
  const [vote, setVote] = useState("");
  const [shared, setShared] = useState(false);

  const copy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      window.prompt("Code copy karein:", code);
    }
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch {
      /* user ne share band kar diya */
    }
  };

  const goBack = () => {
    if (window.history.length > 1) window.history.back();
    else window.location.assign(`/stores/${brandSlug}`);
  };

  return { copied, copy, vote, setVote, shared, share, goBack };
}