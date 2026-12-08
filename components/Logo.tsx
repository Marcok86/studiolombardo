// Marchio ufficiale dello Studio (SL e compasso), dai file vettoriali forniti da Marco in STL_Logo_Vettoriale_SVG.
// "mark": solo monogramma, per intestazione e favicon. "full": logo circolare completo.
export default function Logo({ variant = "mark", dark = false, className }: { variant?: "mark" | "full"; dark?: boolean; className?: string }) {
  const src = `/logo/sl-${variant === "full" ? "logo" : "mark"}${dark ? "-scuro" : ""}.svg`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" aria-hidden="true" className={className} width={variant === "full" ? 1000 : 670} height={variant === "full" ? 1000 : 610} />;
}
