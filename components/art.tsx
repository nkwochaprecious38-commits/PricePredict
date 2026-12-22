// Original vector illustrations used where the layout calls for imagery.
const B = "var(--color-leaf)", L = "var(--color-line)";
export type ArtKind = "trend" | "radial" | "grid" | "globe" | "orbit" | "flow" | "bars" | "scene";

export function Art({ kind, className = "", seed = 0 }: { kind: ArtKind; className?: string; seed?: number }) {
  const dots = (on: (x: number, y: number) => number) => Array.from({ length: 36 }, (_, i) => {
    const x = i % 6, y = Math.floor(i / 6), r = on(x, y);
    return <circle key={i} cx={50 + x * 20} cy={50 + y * 20} r={r || 2.5} fill={r ? B : "#c3c8cf"} />;
  });
  const body = {
    trend: <>{dots((x, y) => (x + y === 5 ? 4 : 0))}<path d="M50 150 Q80 70 150 50" fill="none" stroke={B} strokeWidth="1.5" /><circle cx="150" cy="50" r="9" fill="none" stroke={B} /></>,
    radial: <>{dots((x, y) => ((x * 7 + y * 3) % 8 === 0 ? 3.5 : 0))}{[14, 28].map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke={B} />)}<circle cx="100" cy="100" r="5" fill={B} /></>,
    grid: <>{dots((x, y) => (x > 2 && y < 3 ? 2 + x - y / 2 : 0))}<circle cx="150" cy="50" r="12" fill="none" stroke={B} /></>,
    globe: <g fill="none" stroke={L}>{[100, 76, 50, 24].map((rx) => <ellipse key={rx} cx="100" cy="100" rx={rx} ry="100" />)}{[96, 70, 40].map((ry) => <ellipse key={ry} cx="100" cy="100" rx="100" ry={ry / 1.6} />)}<path d="M40 150 Q80 60 165 70" stroke={B} /><circle cx="165" cy="70" r="4" fill={B} /><circle cx="40" cy="150" r="3" fill={B} /></g>,
    orbit: <g fill="none" stroke={B}>{[0, 60, 120].map((a) => <ellipse key={a} cx="100" cy="100" rx="88" ry="32" transform={`rotate(${a + seed * 15} 100 100)`} />)}<circle cx="100" cy="100" r="22" fill={B} /><circle cx="188" cy="100" r="4" fill={B} /><circle cx="56" cy="24" r="4" fill={B} /></g>,
    flow: <g fill="none" stroke={B}>{[45, 100, 155].map((y) => <g key={y}><circle cx="40" cy={y} r="22" fill="#fff" /><path d={`M62 ${y} H95 L115 100 H136`} /><rect x="31" y={y - 9} width="18" height="18" rx="3" /></g>)}<circle cx="160" cy="100" r="26" fill="#fff" /><circle cx="160" cy="100" r="9" fill={B} /></g>,
    bars: <g>{[60, 92, 78, 120, 104, 150].map((h, i) => <rect key={i} x={22 + i * 28} y={175 - h} width="16" height={h} fill={i === 5 ? B : "var(--color-sky)"} />)}<path d="M30 105 L58 78 L86 88 L114 46 L142 60 L170 18" fill="none" stroke="var(--color-forest)" strokeWidth="2" /></g>,
    scene: null,
  }[kind];
  if (kind === "scene") return (
    <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="1200" height="420" fill="var(--color-forest)" />
      {Array.from({ length: 24 }, (_, i) => {
        const h = 60 + ((i * 53 + seed * 97) % 220);
        return <rect key={i} x={i * 50 + 6} y={420 - h} width="38" height={h} fill={i % 5 === seed % 5 ? B : "#ffffff"} opacity={i % 5 === seed % 5 ? 0.85 : 0.07 + (i % 3) * 0.04} />;
      })}
      <path d={`M0 ${330 - seed * 7} C300 ${280 + seed * 9} 520 ${340 - seed * 11} 760 220 S1080 ${90 + seed * 8} 1200 70`} fill="none" stroke="var(--color-sky)" strokeWidth="2.5" />
      <circle cx="760" cy="220" r="8" fill="#fff" /><circle cx="760" cy="220" r="20" fill="none" stroke="#fff" opacity=".5" />
    </svg>
  );
  return <svg viewBox="0 0 200 200" className={className} aria-hidden="true">{body}</svg>;
}
