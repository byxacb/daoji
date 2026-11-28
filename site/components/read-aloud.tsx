"use client";

import { useState } from "react";

export function ReadAloud({ text }: { text: string }) {
  const [on, setOn] = useState(false);

  function toggle() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (on) {
      window.speechSynthesis.cancel();
      setOn(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = 0.95;
    u.onend = () => setOn(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setOn(true);
  }

  return (
    <button className="btn btn-sm" onClick={toggle}>
      {on ? "停止朗读" : "朗读 90 秒"}
    </button>
  );
}
