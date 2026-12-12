import { IMG, resp } from "@/lib/immagini";

// Sui telefoni le schede occupano al massimo 440 px. Si usano le miniature già disponibili,
// mantenendo le versioni più grandi per i progetti a piena pagina e gli schermi ampi.
export default function AnteprimaFoto({ src, alt, sizes, width, height }: {
  src: string; alt: string; sizes: string; width?: number; height?: number;
}) {
  const base = src.replace(/(?:-[mtsq])?\.webp$/, "");
  const mobile = IMG[base]?.filter(([w]) => w <= 720).map(([w, suffix]) => `${base}${suffix}.webp ${w}w`).join(", ");
  return (
    <picture>
      {mobile && <source media="(max-width: 480px)" srcSet={mobile} sizes="calc(100vw - 40px)" />}
      <img {...resp(src, sizes)} alt={alt} loading="lazy" width={width} height={height} />
    </picture>
  );
}
