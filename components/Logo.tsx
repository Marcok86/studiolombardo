export default function Logo({ stroke = 18, className }: { stroke?: number; className?: string }) {
  return (
    <svg viewBox="0 0 640 600" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth={stroke} transform="translate(-440 -40)">
        <path d="M766 55V632M750 92H782M766 150L470 632M766 150L1050 632M458 605H1062" />
        <circle cx="766" cy="92" r="11" />
        <circle cx="766" cy="428" r="177" />
      </g>
    </svg>
  );
}
