import type { JSX } from "react";

// Titolo diviso in parole: il testo resta leggibile e indicizzabile, le animazioni lo fanno salire parola per parola.
export default function Split({ as = "h2", text, id, className }: { as?: keyof JSX.IntrinsicElements; text: string; id?: string; className?: string }) {
  const Tag = as as "h2";
  const words = text.trim().split(/\s+/);
  return (
    <Tag id={id} className={["split", className].filter(Boolean).join(" ")}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w"><span>{w}</span></span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
