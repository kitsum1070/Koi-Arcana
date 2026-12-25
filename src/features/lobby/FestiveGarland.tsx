import type { CSSProperties, ReactNode } from "react";
import type { FestiveMotif } from "../../data/festivals";

const INK = "#140d10";
const GOLD = "#e3c16a";
const GOLD_DEEP = "#a8843a";
const VERMILION = "#c8433a";
const VERMILION_DEEP = "#8c2622";
const PARCHMENT = "#efe4cf";
const FIR = "#2f6a4d";
const FIR_DEEP = "#173a2b";
const FIR_LIGHT = "#5a9a76";
const BLOSSOM = "#f3bccb";
const BLOSSOM_DEEP = "#cf7f99";
const BARK = "#9a7558";
const PUMPKIN = "#e08a3c";
const PUMPKIN_DEEP = "#a9561f";

const VIEW_W = 390;
const VIEW_H = 110;

function swagPoint(t: number, sag: number): [number, number] {
  return [-10 + 410 * t, 4 + 4 * sag * t * (1 - t)];
}

function swagPath(sag: number): string {
  return `M-10 4 Q195 ${4 + 2 * sag} 400 4`;
}

function Hang({ x, y, index, children }: { x: number; y: number; index: number; children: ReactNode }) {
  const style: CSSProperties = {
    transformOrigin: `${x}px ${y}px`,
    animationDelay: `-${((index * 1.3) % 5).toFixed(2)}s`
  };
  return (
    <g className="garland-hang" style={style}>
      <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>{children}</g>
    </g>
  );
}

function Bauble({ drop, r, fill }: { drop: number; r: number; fill: string }) {
  const cy = drop + 3 + r;
  return (
    <>
      <line x1={0} y1={0} x2={0} y2={drop} stroke={GOLD_DEEP} strokeWidth={1} />
      <rect x={-2.5} y={drop} width={5} height={3.4} fill={GOLD_DEEP} stroke={INK} strokeWidth={0.6} />
      <circle cx={0} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth={1} />
      <ellipse cx={-r * 0.34} cy={cy - r * 0.36} rx={r * 0.3} ry={r * 0.18} fill={PARCHMENT} opacity={0.6} />
    </>
  );
}

function Holly({ x, y, flip }: { x: number; y: number; flip: boolean }) {
  const leaf = "M0 0 C3 -6 8 -6 11 -3 C13 -5 16 -4 18 0 C16 4 13 5 11 3 C8 6 3 6 0 0 Z";
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip ? -1.3 : 1.3} 1.3)`}>
      <path d={leaf} transform="rotate(-28)" fill={FIR_DEEP} stroke={INK} strokeWidth={0.6} />
      <path d={leaf} transform="rotate(34)" fill={FIR} stroke={INK} strokeWidth={0.6} />
      <circle cx={-1} cy={1} r={2.6} fill={VERMILION} stroke={INK} strokeWidth={0.6} />
      <circle cx={3.4} cy={-1.6} r={2.4} fill={VERMILION} stroke={INK} strokeWidth={0.6} />
      <circle cx={2.6} cy={3.4} r={2.2} fill={VERMILION_DEEP} stroke={INK} strokeWidth={0.6} />
    </g>
  );
}

const FIR_TUFT = "M0 0 L-8 9 L-3.4 7.6 L-4 14 L0 9.4 L4 14 L3.4 7.6 L8 9 Z";
const TUFT_FILLS = [FIR, FIR_DEEP, FIR_LIGHT];

function FirGarland() {
  const sag = 38;
  const tufts = Array.from({ length: 38 }, (_, i) => 0.012 + i * 0.0264);
  const baubles = [0.21, 0.35, 0.5, 0.65, 0.79];
  const fills = [VERMILION, GOLD, PARCHMENT, GOLD, VERMILION];
  return (
    <>
      <path d={swagPath(sag)} fill="none" stroke={FIR_DEEP} strokeWidth={7} strokeLinecap="round" />
      {tufts.map((t, i) => {
        const [x, y] = swagPoint(t, sag);
        return (
          <path
            key={t}
            d={FIR_TUFT}
            transform={`translate(${x.toFixed(1)} ${(y - 4).toFixed(1)}) rotate(${(i % 3) * 14 - 14}) scale(${i % 2 === 0 ? 1 : 0.84})`}
            fill={TUFT_FILLS[i % 3]}
            stroke={INK}
            strokeWidth={0.5}
            strokeLinejoin="round"
          />
        );
      })}
      {baubles.map((t, i) => {
        const [x, y] = swagPoint(t, sag);
        return (
          <Hang key={t} x={x} y={y + 8} index={i}>
            <Bauble drop={i % 2 === 0 ? 16 : 8} r={i === 2 ? 8.5 : 6.5} fill={fills[i]} />
          </Hang>
        );
      })}
      {[0.28, 0.72].map((t, i) => {
        const [x, y] = swagPoint(t, sag);
        return <Holly key={t} x={x} y={y + 3} flip={i === 1} />;
      })}
    </>
  );
}

function Lantern() {
  return (
    <>
      <line x1={0} y1={0} x2={0} y2={6} stroke={GOLD_DEEP} strokeWidth={1.2} />
      <rect x={-5} y={6} width={10} height={3.2} fill={GOLD} stroke={INK} strokeWidth={0.6} />
      <ellipse cx={0} cy={21} rx={11} ry={12} fill={VERMILION} stroke={INK} strokeWidth={1} />
      <ellipse cx={0} cy={21} rx={5.6} ry={12} fill="none" stroke={VERMILION_DEEP} strokeWidth={1} />
      <line x1={0} y1={9} x2={0} y2={33} stroke={VERMILION_DEEP} strokeWidth={1} />
      <rect x={-5} y={32.6} width={10} height={3.2} fill={GOLD} stroke={INK} strokeWidth={0.6} />
      <line x1={0} y1={36} x2={0} y2={43} stroke={GOLD} strokeWidth={1.2} />
      <rect x={-1.8} y={42} width={3.6} height={7.5} fill={GOLD} stroke={INK} strokeWidth={0.5} />
    </>
  );
}

function LanternString() {
  const sag = 24;
  const spots = [0.21, 0.355, 0.5, 0.645, 0.79];
  const scales = [0.9, 1.02, 1.22, 1.02, 0.9];
  return (
    <>
      <path d={swagPath(sag)} fill="none" stroke={GOLD_DEEP} strokeWidth={1.8} />
      {spots.map((t, i) => {
        const [x, y] = swagPoint(t, sag);
        return (
          <Hang key={t} x={x} y={y} index={i}>
            <g transform={`scale(${scales[i]})`}>
              <Lantern />
            </g>
          </Hang>
        );
      })}
    </>
  );
}

function Bunting() {
  const sag = 30;
  const fills = [GOLD, VERMILION, PARCHMENT];
  const marks = [VERMILION_DEEP, GOLD, VERMILION];
  const spots = Array.from({ length: 11 }, (_, i) => 0.17 + i * 0.066);
  return (
    <>
      <path d={swagPath(sag)} fill="none" stroke={GOLD_DEEP} strokeWidth={1.8} />
      {spots.map((t, i) => {
        const [x, y] = swagPoint(t, sag);
        return (
          <Hang key={t} x={x} y={y} index={i}>
            <path d="M-10 0 L10 0 L0 25 Z" fill={fills[i % 3]} stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
            <circle cx={0} cy={8.5} r={2.4} fill={marks[i % 3]} />
          </Hang>
        );
      })}
    </>
  );
}

function Blossom({ x, y, r = 3.5 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <circle
          key={deg}
          cx={0}
          cy={-r * 1.15}
          r={r}
          transform={`rotate(${deg})`}
          fill={BLOSSOM}
          stroke={BLOSSOM_DEEP}
          strokeWidth={0.6}
        />
      ))}
      <circle cx={0} cy={0} r={r * 0.46} fill={GOLD} />
    </g>
  );
}

function BlossomBranch() {
  const flowers: [number, number, number?][] = [
    [70, 9],
    [90, 21, 4],
    [113, 28],
    [139, 35, 4.2],
    [108, 41],
    [126, 52, 3.8],
    [100, 5, 3]
  ];
  return (
    <>
      <path d="M52 -4 C70 18 96 26 142 34" fill="none" stroke={BARK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M96 24 C104 36 112 42 127 52" fill="none" stroke={BARK} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M78 14 C86 12 95 9 102 4" fill="none" stroke={BARK} strokeWidth={2} strokeLinecap="round" />
      {flowers.map(([x, y, r]) => (
        <Blossom key={`${x}_${y}`} x={x} y={y} r={r} />
      ))}
    </>
  );
}

function BlossomBranches() {
  const left: CSSProperties = { transformOrigin: "52px 0px" };
  const right: CSSProperties = { transformOrigin: "338px 0px", animationDelay: "-2.6s" };
  return (
    <>
      <g className="garland-hang" style={left}>
        <BlossomBranch />
      </g>
      <g className="garland-hang" style={right}>
        <g transform={`translate(${VIEW_W} 0) scale(-0.88 0.88)`}>
          <BlossomBranch />
        </g>
      </g>
    </>
  );
}

function BambooWishes() {
  const sag = 20;
  const leaf = "M0 0 Q10 -3.4 20 0 Q10 3.4 0 0 Z";
  const leaves = [0.19, 0.27, 0.34, 0.42, 0.58, 0.66, 0.73, 0.81];
  const strips = [0.23, 0.31, 0.39, 0.5, 0.61, 0.69, 0.77];
  const fills = [VERMILION, PARCHMENT, GOLD, FIR_LIGHT, GOLD, PARCHMENT, VERMILION];
  const drops = [10, 22, 8, 18, 8, 22, 10];
  return (
    <>
      <path d={swagPath(sag)} fill="none" stroke={FIR_DEEP} strokeWidth={4.4} strokeLinecap="round" />
      <path d={swagPath(sag)} fill="none" stroke={FIR} strokeWidth={2.6} />
      {leaves.map((t, i) => {
        const [x, y] = swagPoint(t, sag);
        const tilt = (i % 2 === 0 ? -1 : 1) * (22 + (i % 3) * 9);
        return (
          <g key={t} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${t < 0.5 ? 180 - tilt : tilt})`}>
            <path d={leaf} fill={FIR} stroke={FIR_DEEP} strokeWidth={0.6} />
          </g>
        );
      })}
      {strips.map((t, i) => {
        const [x, y] = swagPoint(t, sag);
        const drop = drops[i];
        return (
          <Hang key={t} x={x} y={y + 1} index={i}>
            <line x1={0} y1={0} x2={0} y2={drop} stroke={PARCHMENT} strokeWidth={0.8} />
            <rect x={-4.6} y={drop} width={9.2} height={29} fill={fills[i]} stroke={INK} strokeWidth={0.7} />
            <line x1={-1.4} y1={drop + 6} x2={-1.4} y2={drop + 22} stroke={INK} strokeWidth={0.9} opacity={0.55} />
            <line x1={1.8} y1={drop + 6} x2={1.8} y2={drop + 16} stroke={INK} strokeWidth={0.9} opacity={0.55} />
          </Hang>
        );
      })}
    </>
  );
}

function Pumpkin() {
  return (
    <>
      <line x1={0} y1={0} x2={0} y2={9} stroke={PUMPKIN_DEEP} strokeWidth={1.2} />
      <rect x={-1.6} y={8.4} width={3.2} height={4.6} fill={FIR_DEEP} stroke={INK} strokeWidth={0.5} />
      <ellipse cx={0} cy={23} rx={12} ry={10} fill={PUMPKIN} stroke={INK} strokeWidth={1} />
      <ellipse cx={0} cy={23} rx={5.4} ry={10} fill="none" stroke={PUMPKIN_DEEP} strokeWidth={1} />
      <path d="M-7 21.5 L-2.4 21.5 L-4.7 17.6 Z M2.4 21.5 L7 21.5 L4.7 17.6 Z" fill={INK} />
      <path d="M-6 25.4 L-3 28 L0 25.4 L3 28 L6 25.4" fill="none" stroke={INK} strokeWidth={1.3} strokeLinejoin="round" />
    </>
  );
}

function PaperGhost() {
  return (
    <>
      <line x1={0} y1={0} x2={0} y2={10} stroke={PARCHMENT} strokeWidth={0.8} />
      <path
        d="M-7.5 34 L-7.5 18 A7.5 7.5 0 0 1 7.5 18 L7.5 34 L5 30.6 L2.5 34 L0 30.6 L-2.5 34 L-5 30.6 Z"
        fill={PARCHMENT}
        stroke={INK}
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      <circle cx={-2.7} cy={19.4} r={1.3} fill={INK} />
      <circle cx={2.7} cy={19.4} r={1.3} fill={INK} />
    </>
  );
}

function LanternNight() {
  const sag = 26;
  const spots = [0.21, 0.355, 0.5, 0.645, 0.79];
  return (
    <>
      <path d={swagPath(sag)} fill="none" stroke={PUMPKIN_DEEP} strokeWidth={1.8} />
      {spots.map((t, i) => {
        const [x, y] = swagPoint(t, sag);
        return (
          <Hang key={t} x={x} y={y} index={i}>
            {i % 2 === 0 ? <Pumpkin /> : <PaperGhost />}
          </Hang>
        );
      })}
    </>
  );
}

const GARLANDS: Record<FestiveMotif, () => ReactNode> = {
  snow: FirGarland,
  lantern: LanternString,
  spark: Bunting,
  petal: BlossomBranches,
  star: BambooWishes,
  ember: LanternNight
};

export function FestiveGarland({ motif, paused = false }: { motif: FestiveMotif; paused?: boolean }) {
  const Drawing = GARLANDS[motif];
  return (
    <svg
      className={`festive-garland${paused ? " is-paused" : ""}`}
      data-motif={motif}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
      focusable="false"
    >
      <Drawing />
    </svg>
  );
}
