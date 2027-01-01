import { useState, useEffect } from "react";

export default function TypeWriter({ phrases }) {
  const [idx,  setIdx]  = useState(0);
  const [text, setText] = useState("");
  const [del,  setDel]  = useState(false);

  useEffect(() => {
    const ph = phrases[idx];
    let t;

    if (!del && text === ph) {
      // Finished typing — wait then start deleting
      t = setTimeout(() => setDel(true), 2400);
    } else if (del && text === "") {
      // Finished deleting — move to next phrase
      setDel(false);
      setIdx(i => (i + 1) % phrases.length);
    } else {
      // Type or delete one character
      t = setTimeout(
        () => setText(del ? text.slice(0, -1) : ph.slice(0, text.length + 1)),
        del ? 36 : 75
      );
    }

    return () => clearTimeout(t);
  }, [text, del, idx, phrases]);

  return (
    <span>
      {text}
      <span style={{ animation: "blink 1s infinite", color: "var(--accent)" }}>|</span>
    </span>
  );
}