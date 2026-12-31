import type { CSSProperties, ReactNode } from "react";
import { COLORS as C } from "@/lib/tokens";
import { cn } from "@/lib/utils";

/* The characters, their scenes, the two portraits and the logo. They are decoration, so screen readers skip them.
   `scripts/pictures.tsx` saves the same scenes as pictures for the emails and the PDF. */

const INK = C.foreground;
type Kind = "block" | "dot" | "arch" | "tall";
type Mood = "happy" | "sleep" | "wow" | "sad" | "calm";
type Arm = "down" | "up" | "out" | "hip";

const Line = ({ d, color, width = 2.5, ...rest }: { d: string; color: string; width?: number; className?: string; style?: CSSProperties }) => (
  <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" {...rest} />
);

function Face({ x, y, size: s, mood, look }: { x: number; y: number; size: number; mood: Mood; look: number }) {
  const gap = 0.17 * s, r = 0.085 * s, m = y + 0.2 * s, width = Math.max(1.4, 0.035 * s);
  const eyes = [-1, 1].map((side) => x + side * gap);
  return (
    <>
      {mood === "sleep"
        ? eyes.map((ex) => <Line key={ex} color={INK} width={width} d={`M${ex - r} ${y}Q${ex} ${y + r * 1.1} ${ex + r} ${y}`} />)
        : (
          <g className="part animate-blink">
            {eyes.map((ex) => <g key={ex}><circle cx={ex} cy={y} r={r} fill={C.white} /><circle cx={ex + look * r * 0.45} cy={y + (mood === "sad" ? r * 0.2 : 0)} r={r * 0.58} fill={INK} /></g>)}
          </g>
        )}
      {mood === "wow" ? <ellipse cx={x} cy={m + 0.02 * s} rx={0.045 * s} ry={0.06 * s} fill={INK} />
        : mood === "calm" ? <Line color={INK} width={width} d={`M${x - 0.06 * s} ${m + 0.02 * s}H${x + 0.06 * s}`} />
        : mood === "sad" ? <Line color={INK} width={width} d={`M${x - 0.08 * s} ${m + 0.05 * s}Q${x} ${m - 0.04 * s} ${x + 0.08 * s} ${m + 0.05 * s}`} />
        : <Line color={INK} width={width} d={`M${x - 0.09 * s} ${m - 0.02 * s}Q${x} ${m + 0.09 * s} ${x + 0.09 * s} ${m - 0.02 * s}`} />}
    </>
  );
}

/* For each shape: its width, its height, and how far down the face is. All relative to its size. */
const SHAPES: Record<Kind, [number, number, number]> = { block: [1, 0.9, 0.4], dot: [1, 1, 0.42], arch: [0.94, 0.92, 0.46], tall: [0.66, 1.3, 0.27] };
const REACH: Record<Exclude<Arm, "hip">, [number, number]> = { down: [0.14, 0.2], up: [0.2, -0.3], out: [0.26, 0] };

type MateProps = { kind: Kind; /** Its middle. */ x: number; /** The line it stands on. */ y?: number; size: number; color: string; mood?: Mood; look?: number; arms?: [Arm, Arm]; line: string; legs?: boolean; /** Its turn to step up. */ turn?: number };

function Mate({ kind, x, y = 119, size: s, color, mood = "happy", look = 0, arms = ["down", "down"], line, legs = true, turn = 0 }: MateProps) {
  const [w, h, eyes] = SHAPES[kind].map((n, i) => (i < 2 ? n * s : n));
  const bottom = y - (legs ? 0.17 * s : 0), top = bottom - h, stroke = Math.max(2, 0.05 * s), shoulder = bottom - h * 0.42;
  const r = w / 2, q = 0.12 * s;
  return (
    <g className="part animate-step-up" style={{ animationDelay: `${turn * 90}ms` }}>
      {legs && [-0.17, 0.17].map((leg) => <Line key={leg} color={line} width={stroke} d={`M${x + leg * s} ${bottom - 2}V${y - stroke / 2}H${x + leg * s + 0.07 * s}`} />)}
      {arms.map((arm, i) => {
        const side = i ? 1 : -1, sx = x + side * (w / 2 - 0.02 * s);
        if (arm === "hip") return <Line key={i} color={line} width={stroke} d={`M${sx} ${shoulder - 0.06 * s}L${sx + side * 0.16 * s} ${shoulder + 0.06 * s}L${sx} ${shoulder + 0.17 * s}`} />;
        const [dx, dy] = REACH[arm];
        return <Line key={i} color={line} width={stroke} className={arm === "up" ? "animate-wave" : undefined} style={{ transformOrigin: `${sx}px ${shoulder}px` }} d={`M${sx} ${shoulder}Q${sx + side * dx * s * 0.9} ${shoulder + dy * s * 0.2 + 0.04 * s} ${sx + side * dx * s} ${shoulder + dy * s}`} />;
      })}
      {kind === "block" ? <rect x={x - r} y={top} width={w} height={h} rx={0.2 * s} fill={color} />
        : kind === "dot" ? <circle cx={x} cy={top + r} r={r} fill={color} />
        : kind === "tall" ? <rect x={x - r} y={top} width={w} height={h} rx={r} fill={color} />
        : <path fill={color} d={`M${x - r} ${top + r}A${r} ${r} 0 0 1 ${x + r} ${top + r}V${bottom - q}Q${x + r} ${bottom} ${x + r - q} ${bottom}H${x - r + q}Q${x - r} ${bottom} ${x - r} ${bottom - q}Z`} />}
      <Face x={x} y={top + h * eyes} size={s * (kind === "tall" ? 0.9 : 1)} mood={mood} look={look} />
    </g>
  );
}

/** Small paper pieces. Every third one is a dot, a strip or a line. */
const Confetti = ({ pieces }: { pieces: [number, number, string][] }) => pieces.map(([x, y, color], i) =>
  i % 3 === 0 ? <circle key={i} cx={x} cy={y} r={3} fill={color} /> : i % 3 === 1 ? <rect key={i} x={x} y={y} width={7} height={4} rx={2} fill={color} /> : <Line key={i} color={color} width={3} d={`M${x} ${y}L${x + 5} ${y + 7}`} />);

type Draw = (line: string, /** Pink characters turn blue on a pink background. */ pink: string) => ReactNode;
/** Each scene is 120 high, with its width first. */
const SCENES = {
  team: [312, (line, pink) => <><Mate kind="tall" x={42} size={58} color={C.sky} look={1} arms={["down", "up"]} line={line} /><Mate turn={1} kind="block" x={116} size={72} color={C.mint} look={1} line={line} /><Mate turn={2} kind="dot" x={198} size={56} color={pink} mood="wow" look={-1} arms={["up", "up"]} line={line} /><Mate turn={3} kind="arch" x={270} size={62} color={C.butter} look={-1} arms={["up", "down"]} line={line} /></>],
  add: [236, (line) => <><Mate kind="block" x={70} size={88} color={C.mint} look={1} arms={["hip", "out"]} line={line} /><Mate turn={3} kind="block" x={178} y={107} size={48} color={C.butter} mood="wow" look={-1} arms={["up", "up"]} line={line} /><Line color={line} d="M158 119H198" /></>],
  wait: [168, (line) => <><Mate kind="arch" x={60} size={82} color={C.coral} look={1} arms={["down", "up"]} line={line} /><circle cx={134} cy={42} r={24} fill={C.white} stroke={INK} strokeWidth={2.5} /><Line color={INK} d="M134 28.8V42L143.1 46.8" /></>],
  idea: [168, (line, pink) => (
    <>
      <Mate kind="dot" x={62} size={80} color={pink} look={1} arms={["down", "up"]} line={line} />
      <circle cx={134} cy={40} r={18} fill={C.butter} /><rect x={126.4} y={55.5} width={15.1} height={9} rx={2.9} fill={line} />
      {[[0, -1], [-0.8, -0.6], [0.8, -0.6], [-1, 0.1], [1, 0.1]].map(([a, b]) => <Line key={`${a}${b}`} color={C.butter} d={`M${134 + a * 26.1} ${40 + b * 26.1}L${134 + a * 33.3} ${40 + b * 33.3}`} />)}
    </>
  )],
  yes: [232, (line, pink) => <><Mate kind="block" x={66} size={74} color={C.mint} look={1} arms={["down", "up"]} line={line} /><Mate turn={1} kind="dot" x={166} size={66} color={pink} look={-1} arms={["up", "down"]} line={line} /><Confetti pieces={[[20, 20, C.rose], [48, 10, C.butter], [98, 8, C.sky], [116, 20, C.coral], [134, 8, C.mint], [186, 16, C.butter], [212, 32, C.sky], [8, 52, C.butter], [222, 60, C.rose]]} /></>],
  cheer: [160, (line) => <><Mate kind="block" x={80} size={76} color={C.mint} arms={["up", "up"]} line={line} /><Confetti pieces={[[14, 40, C.rose], [30, 12, C.butter], [58, 6, C.sky], [84, 14, C.coral], [108, 4, C.butter], [134, 16, C.sky], [148, 46, C.coral], [8, 70, C.butter]]} /></>],
  calm: [130, (line) => <Mate kind="tall" x={66} size={66} color={C.sky} mood="calm" look={-1} arms={["down", "hip"]} line={line} />],
  sent: [210, (line) => (
    <>
      <Mate kind="tall" x={48} size={68} color={C.sky} look={1} arms={["down", "out"]} line={line} />
      <rect x={92} y={42} width={62} height={42.2} rx={5.6} fill={C.white} stroke={INK} strokeWidth={2.5} /><Line color={INK} d="M97 48.7L123 67.3L149 48.7" />
      {[[0, 50], [1, 64], [0, 78]].map(([a, y]) => <Line key={y} color={line} d={`M${166 + a * 4} ${y}H${190 + a * 8}`} />)}
    </>
  )],
  lost: [228, (line, pink) => (
    <>
      <Mate kind="dot" x={56} size={72} color={pink} mood="sad" look={1} line={line} />
      <Line color={line} width={6} d="M118 74H112A15 15 0 0 1 112 44H126" /><Line color={line} width={6} d="M178 44H192A15 15 0 0 1 192 74H178" />
      <Line color={line} width={3} d="M142 42L137 32M152 40V28M162 42L167 32" />
    </>
  )],
  sleep: [196, (line) => <><Mate kind="block" x={72} size={84} color={C.mint} mood="sleep" line={line} /><Line color={line} width={3.5} d="M134 40H150L134 58H150" /><Line color={line} width={3} d="M160 16H172L160 30H172" /></>],
  bye: [196, (line, pink) => (
    <>
      <Mate kind="block" x={72} size={80} color={pink} mood="sad" look={1} arms={["up", "down"]} line={line} />
      <Line color={line} d="M150.5 82V75H167.5V82" /><rect x={134} y={82} width={50} height={35} rx={6} fill={C.coral} /><Line color={INK} d="M147 84V115M171 84V115" />
    </>
  )],
  limit: [236, (line, pink) => <><rect x={12} y={34} width={96} height={84} rx={18} stroke={line} strokeWidth={2.5} strokeDasharray="7 7" /><Mate kind="block" x={60} y={115} size={66} color={C.mint} look={1} arms={["hip", "hip"]} line={line} legs={false} /><Mate turn={1} kind="arch" x={142} size={46} color={C.butter} mood="calm" look={-1} line={line} /><Mate turn={2} kind="dot" x={200} size={44} color={pink} mood="calm" look={-1} line={line} /></>],
  done: [200, (line) => <><Mate kind="block" x={72} size={84} color={C.mint} look={1} arms={["hip", "out"]} line={line} /><circle cx={148} cy={60} r={26} fill={line === INK ? C.brand : C.coral} /><Line color={C.white} width={5.2} d="M137 60.5L145.4 68.8L159.4 51.7" /></>],
  oops: [150, (line) => <Mate kind="arch" x={74} size={84} color={C.coral} mood="sad" arms={["hip", "hip"]} line={line} />],
} satisfies Record<string, [number, Draw]>;

export type SceneName = keyof typeof SCENES;
export const SCENE_NAMES = Object.keys(SCENES) as SceneName[];
/** What it stands on. Lines are light on the dark band. */
export type SceneOn = "brand" | "blush" | "light";

/** 120 pixels high, unless `className` says otherwise. The feet always stand on the bottom edge. */
export function Scene({ name, on = "light", className }: { name: SceneName; on?: SceneOn; className?: string }) {
  const [width, draw] = SCENES[name];
  return <svg aria-hidden viewBox={`0 0 ${width} 120`} preserveAspectRatio="xMidYMax meet" fill="none" className={cn("block w-auto max-w-full shrink-0", className ?? "h-30")}>{draw(on === "brand" ? C.background : INK, on === "blush" ? C.sky : C.blush)}</svg>;
}

const MINIS = {
  success: { kind: "block", color: C.mint, arms: ["up", "up"], size: 0.74 },
  warning: { kind: "arch", color: C.butter, mood: "calm", size: 0.74 },
  idea: { kind: "dot", color: C.blush, arms: ["up", "down"], size: 0.74 },
} satisfies Record<string, Pick<MateProps, "kind" | "color" | "arms" | "mood" | "size">>;
/** One small character, inside a message. */
export function Mini({ name, on = "light", className }: { name: keyof typeof MINIS; on?: SceneOn; className?: string }) {
  const { size, ...mate } = MINIS[name];
  return <svg aria-hidden viewBox="0 0 73 56" fill="none" className={cn("block shrink-0", className)}><Mate {...mate} x={36.5} y={55} size={size * 56} line={on === "brand" ? C.background : INK} /></svg>;
}

/* Hair, skin and glasses are only in the two portraits, so they are not design tokens. */
const DARK_HAIR = "#2b1c1a";
const PEOPLE = {
  client: {
    back: C.blush, shirt: C.brand, neck: "#b97a56", skin: "#c98b66", hair: DARK_HAIR, glasses: false, face: [26, 29],
    behind: <><circle cx={40} cy={13} r={10} fill={DARK_HAIR} /><circle cx={40} cy={35} r={21} fill={DARK_HAIR} /></>,
    front: "M25 36Q38 34 43 23Q48 33 55 35Q54 20 40 20Q26 20 25 36Z",
  },
  designer: {
    back: C.sky, shirt: C.butter, neck: "#e3ae8c", skin: "#f1c4a4", hair: "#8a4b2d", glasses: true, face: [24, 31], behind: null,
    front: "M23 34Q20 17 34 17Q42 11 50 17Q61 20 57 34Q52 27 42 28Q30 29 23 34Z",
  },
} as const;
export type Person = keyof typeof PEOPLE;

/** The client or the designer. The same two faces everywhere, so that it is always clear who said something. */
export function Portrait({ of, className }: { of: Person; className?: string }) {
  const p = PEOPLE[of];
  return (
    <svg aria-hidden viewBox="0 0 80 80" fill="none" className={cn("block shrink-0", className ?? "size-10")}>
      <circle cx={40} cy={40} r={40} fill={p.back} />
      {p.behind}
      <path fill={p.shirt} d="M16 71Q18 56.5 40 56.5Q62 56.5 64 71A40 40 0 0 1 16 71Z" />
      <rect x={34} y={48} width={12} height={13} rx={5} fill={p.neck} />
      <rect x={26} y={p.face[0]} width={28} height={p.face[1]} rx={14} fill={p.skin} />
      <path fill={p.hair} d={p.front} />
      {[34, 46].map((x) => <g key={x}>{p.glasses && <circle cx={x} cy={39} r={5} stroke={INK} strokeWidth={2} />}<circle cx={x} cy={39} r={1.9} fill={INK} /></g>)}
      <Line color={INK} width={2} d="M35 47Q40 51 45 47" />
    </svg>
  );
}

/** The logo: an agreed piece, with an added piece in its corner. */
export const LogoMark = ({ className = "size-7" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 28 28" fill="none" className={cn("block shrink-0", className)}>
    <path fill={C.mint} d="M6 3H14V9Q14 13 18 13H25V21Q25 25 21 25H6Q2 25 2 21V7Q2 3 6 3Z" />
    <rect x={17} y={1.5} width={9.5} height={9} rx={2.8} fill={C.butter} />
    <circle cx={8} cy={17} r={1.5} fill={INK} /><circle cx={14} cy={17} r={1.5} fill={INK} />
  </svg>
);
