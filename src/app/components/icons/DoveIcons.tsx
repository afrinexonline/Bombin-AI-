import type { ReactNode, SVGProps } from "react";

/*
 * Bombin dove icon set (Step 5A).
 * Original line icons of our dove mascot, drawn to match lucide-react:
 * 24×24 box, 2px line, round ends and corners, colour from `currentColor`.
 * Use them anywhere the app means "AI". They size like lucide icons
 * (`size` prop, or Tailwind `w-4 h-4`). `glow` adds a soft cyan glow for
 * hero and feature spots.
 */

export type DoveIconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  size?: number | string;
  strokeWidth?: number;
  glow?: boolean;
};

// The dove: body with head, beak and forked tail; one raised wing; the eye.
const BODY =
  "M15.1 7.2c-.1-2 1.9-3.5 3.8-2.5.6.3 1 .9 1.1 1.5l2 .9-2 .7c-.2 4.7-3.7 8.6-8.4 8.8L3.5 18.8l3.3-3.4L3 13.6c3.9.1 7-1 9.2-3";
const WING = "M12.2 10.6C8.6 9.9 5.4 7.4 3.6 3.4c4.8-.5 9.2.9 11.5 3.8";
const EYE = "M17.8 6.6h.01";

// In the combined icons the dove shrinks to 80% (top left) to make room for a badge.
const SMALL = 0.8;

const GLOW_STYLE = { filter: "drop-shadow(0 0 6px rgba(1,196,250,0.6)) drop-shadow(0 0 14px rgba(1,196,250,0.3))" };

function DoveShape({ small, strokeWidth }: { small?: boolean; strokeWidth: number }) {
  const paths = (
    <>
      <path d={BODY} />
      <path d={WING} />
      <path d={EYE} />
    </>
  );
  return small ? (
    <g transform={`translate(-0.4 -0.6) scale(${SMALL})`} strokeWidth={strokeWidth / SMALL}>
      {paths}
    </g>
  ) : (
    <g transform="translate(-0.5 0.9)">{paths}</g>
  );
}

function Svg({ size = 24, strokeWidth = 2, glow, style, children, ...rest }: DoveIconProps & { children: ReactNode }) {
  const labelled = rest["aria-label"] !== undefined || rest["aria-labelledby"] !== undefined;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      focusable="false"
      style={glow ? { ...GLOW_STYLE, ...style } : style}
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Dove in flight: "AI", "Bombin AI", "AI assistant". */
export function Dove(props: DoveIconProps) {
  const sw = props.strokeWidth ?? 2;
  return (
    <Svg {...props}>
      <DoveShape strokeWidth={sw} />
    </Svg>
  );
}

/** Dove with a message bubble: AI replies and chat. */
export function DoveChat(props: DoveIconProps) {
  const sw = props.strokeWidth ?? 2;
  return (
    <Svg {...props}>
      <DoveShape small strokeWidth={sw} />
      <path d="M22 16.5a1.5 1.5 0 0 0-1.5-1.5h-4.5a1.5 1.5 0 0 0-1.5 1.5V19a1.5 1.5 0 0 0 1.5 1.5h.5V23l2.6-2.5h1.9A1.5 1.5 0 0 0 22 19z" />
    </Svg>
  );
}

/** Dove with a spark: "smart", "AI-powered" and magic actions. */
export function DoveSpark(props: DoveIconProps) {
  const sw = props.strokeWidth ?? 2;
  return (
    <Svg {...props}>
      <DoveShape small strokeWidth={sw} />
      <path d="M18.5 14.8c.3 2 1.7 3.4 3.7 3.7-2 .3-3.4 1.7-3.7 3.7-.3-2-1.7-3.4-3.7-3.7 2-.3 3.4-1.7 3.7-3.7z" />
    </Svg>
  );
}

/** Dove with a tick: AI success and done states. */
export function DoveCheck(props: DoveIconProps) {
  const sw = props.strokeWidth ?? 2;
  return (
    <Svg {...props}>
      <DoveShape small strokeWidth={sw} />
      <path d="m14.8 18.6 2.5 2.5 5-5" />
    </Svg>
  );
}

/** Dove with linked nodes (a light hint of a brain): AI training and memory. */
export function DoveBrain(props: DoveIconProps) {
  const sw = props.strokeWidth ?? 2;
  return (
    <Svg {...props}>
      <DoveShape small strokeWidth={sw} />
      <circle cx="18.2" cy="15.8" r="1.1" />
      <circle cx="15.4" cy="20.6" r="1.1" />
      <circle cx="21" cy="20.6" r="1.1" />
      <path d="m17.65 16.75-1.7 2.9M18.75 16.75l1.7 2.9M16.5 20.6h3.4" />
    </Svg>
  );
}
