// Icone a tratto dello Studio (24×24, stroke 1.6), usate in tutto il sito.
const IC: Record<string, string> = {
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  freccia: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  pianta: '<rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M3 10h7v11M14 3v7h7M14 14h7"/>',
  casco: '<path d="M4 16a8 8 0 0 1 16 0"/><path d="M2.5 16h19v2.5h-19zM12 8V5M8.5 9.5 7 7M15.5 9.5 17 7"/>',
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 15.5h7M9 19h4"/>',
  cubo: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><path d="m12 7 4.5 2.5v5L12 17l-4.5-2.5v-5zM12 12v5M12 12l4.5-2.5M12 12 7.5 9.5"/>',
  gnss: '<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/><path d="M5 21h14"/>',
  lente: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M8 12V9.5l2.5-2 2.5 2V12z"/>',
  monete: '<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 10v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-4M5 14v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-4"/>',
  casa: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>',
  rullo: '<rect x="3" y="3" width="14" height="6" rx="1.5"/><path d="M17 6h3v5h-8v3M11 14h2v7h-2z"/>',
  lista: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M8.5 10l1.5 1.5 2.5-2.5M8.5 15.5l1.5 1.5 2.5-2.5M14 10.5h2M14 16h2"/>',
  treppiede: '<path d="M12 3v4M9 7h6l-1 3h-4zM11 10 5 21M13 10l6 11M12 10v11"/>',
  blocchi: '<path d="m12 3 4 2.2v4.4L12 12 8 9.6V5.2zM6 12.5l4 2.2v4.4L6 21.5l-4-2.4v-4.4zM18 12.5l4 2.2v4.4l-4 2.4-4-2.4v-4.4z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="m12 12 7-7M16 5h3v3"/>',
  strati: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  badge: '<path d="m12 2.5 2.4 1.7 2.9-.1.9 2.8 2.3 1.8-.9 2.8.9 2.8-2.3 1.8-.9 2.8-2.9-.1L12 21.5l-2.4-1.7-2.9.1-.9-2.8-2.3-1.8.9-2.8-.9-2.8 2.3-1.8.9-2.8 2.9.1z"/><path d="m8.5 12 2.4 2.4 4.6-4.6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
  slam: '<circle cx="12" cy="12" r="2.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  render: '<path d="m12 2.5 8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M12 12v9.5M12 12l8.5-4.7M12 12 3.5 7.3"/>',
  anni: '<path d="M12 21c-4 0-7-3-7-7 0-3 2-5.5 2-8.5 2 1 3 3 3 5 1-2 2.5-3 4-6 1.5 3 4 5.5 4 9.5 0 4-2.5 7-6 7z"/>',
  gente: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5"/>',
  edifici: '<path d="M4 21V9l6-3v15M10 21V4l7 3v14M17 21v-9l3 1.5V21M2 21h20"/>'
};
export const Ico = ({ k, className }: { k: string; className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: IC[k] }} />
);

