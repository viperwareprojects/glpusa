import { ICON_PATH, RX_PATH, WORDMARK_PATH } from "@/lib/logoPaths";

type Props = {
  className?: string;
  /** Height in px; width scales automatically. */
  height?: number;
  /** Light version for dark backgrounds. */
  inverted?: boolean;
  /** Hide the Rx (used in tight spaces). */
  hideRx?: boolean;
};

/** Official DirectPeptidesRx logo. Files live in public/brand. */
export default function Logo({ className = "", height = 26, inverted = false, hideRx = false }: Props) {
  const vbWidth = hideRx ? 197 : 233.15;
  const width = (vbWidth / 28) * height;
  const ink = inverted ? "#FFFFFF" : "#292E4C";
  const blue = inverted ? "#5EB0FF" : "#007EFF";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${vbWidth} 28`}
      width={width}
      height={height}
      fill="none"
      role="img"
      aria-label="DirectPeptidesRx"
      className={`block ${className}`}
    >
      <path fill={ink} d={WORDMARK_PATH} />
      <path fill={blue} d={ICON_PATH} />
      {!hideRx && <path fill={blue} d={RX_PATH} />}
    </svg>
  );
}
