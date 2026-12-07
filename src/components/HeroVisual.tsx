import { Laptop, Smartphone, Tv, Gamepad2, Cctv, Tablet, Speaker, Thermometer, type LucideIcon } from "lucide-react";

/** Original SVG: connected home, wireless arcs, fiber lines and network nodes. */
export function HeroVisual() {
  // Each node is a connected device a home might have online.
  const nodes: { x: number; y: number; Icon: LucideIcon }[] = [
    { x: 70, y: 90, Icon: Laptop },
    { x: 160, y: 40, Icon: Smartphone },
    { x: 420, y: 55, Icon: Tv },
    { x: 500, y: 150, Icon: Gamepad2 },
    { x: 60, y: 270, Icon: Cctv },
    { x: 470, y: 330, Icon: Tablet },
    { x: 330, y: 385, Icon: Speaker },
    { x: 130, y: 375, Icon: Thermometer },
  ];
  const R = 21;
  return (
    <svg viewBox="0 0 560 440" role="img" aria-label="Illustration of a connected home linked to a network of fiber lines, wireless signals and nodes" className="h-auto w-full">
      <defs>
        <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3485FF" /><stop offset="1" stopColor="#39C6E8" />
        </linearGradient>
        <radialGradient id="hv-glow" cx="50%" cy="55%" r="50%">
          <stop offset="0" stopColor="#3485FF" stopOpacity="0.28" /><stop offset="1" stopColor="#3485FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="280" cy="230" rx="260" ry="200" fill="url(#hv-glow)" />
      {/* fiber lines */}
      <g stroke="url(#hv-line)" strokeWidth="1.4" fill="none" opacity="0.85">
        {nodes.map(({ x, y }, i) => (
          <path key={i} className="line-flow" style={{ animationDelay: `${i * 0.3}s` }} d={`M${x} ${y} C ${(x + 280) / 2} ${y}, ${(x + 280) / 2} 240, 280 250`} />
        ))}
      </g>
      {/* wireless arcs */}
      <g stroke="#39C6E8" fill="none" strokeLinecap="round">
        <path d="M232 150 a68 68 0 0 1 96 0" strokeWidth="2" opacity="0.9" />
        <path d="M210 128 a98 98 0 0 1 140 0" strokeWidth="2" opacity="0.6" />
        <path d="M188 106 a128 128 0 0 1 184 0" strokeWidth="2" opacity="0.35" />
      </g>
      {/* device nodes */}
      {nodes.map(({ x, y, Icon }, i) => (
        <g key={i}>
          <circle className="node-pulse" style={{ animationDelay: `${i * 0.4}s` }} cx={x} cy={y} r={R + 8} fill="#3485FF" opacity="0.12" />
          <circle cx={x} cy={y} r={R} fill="#0B1424" stroke={i % 2 ? "#39C6E8" : "#3485FF"} strokeWidth="1.5" />
          <Icon x={x - 11} y={y - 11} width={22} height={22} strokeWidth={1.7} stroke={i % 2 ? "#39C6E8" : "#5A9DFF"} aria-hidden="true" />
        </g>
      ))}
      {/* home */}
      <g>
        <rect x="190" y="205" width="180" height="110" rx="10" fill="#131E30" stroke="#26344A" strokeWidth="1.5" />
        <path d="M172 214 L280 150 L388 214" fill="#101827" stroke="#3485FF" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="280" cy="188" r="6" fill="#39C6E8" />
        <rect x="256" y="252" width="48" height="63" rx="5" fill="#0B1424" stroke="#26344A" />
        <rect x="210" y="228" width="34" height="28" rx="4" fill="#0B1424" stroke="#3485FF" strokeOpacity="0.6" />
        <rect x="316" y="228" width="34" height="28" rx="4" fill="#0B1424" stroke="#3485FF" strokeOpacity="0.6" />
        <path d="M219 242 h16 M325 242 h16" stroke="#39C6E8" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      </g>
      <circle cx="280" cy="250" r="3" fill="#F5F7FB" />
    </svg>
  );
}
