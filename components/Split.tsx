import type { JSX } from "react";

// Titolo di sezione semplice (le vecchie animazioni parola per parola sono state tolte).
export default function Split({ as = "h2", text, id, className }: { as?: keyof JSX.IntrinsicElements; text: string; id?: string; className?: string }) {
  const Tag = as as "h2";
  return <Tag id={id} className={className}>{text}</Tag>;
}
