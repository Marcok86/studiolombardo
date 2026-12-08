export const FOTO_RILIEVO_SLAM = {
  src: "/img/ctx/rilievi-slam.webp",
  alt: "Marco Lombardo con uno scanner laser SLAM palmare in cantiere",
  didascalia: "Marco Lombardo · Rilievo 3D"
};

export function didascaliaImmagine(src: string) {
  if (src === FOTO_RILIEVO_SLAM.src) return FOTO_RILIEVO_SLAM.didascalia;
  return src.startsWith("/img/ctx/") ? "Immagine illustrativa" : "Render di progetto";
}
