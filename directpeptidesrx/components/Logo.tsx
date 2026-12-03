import { ICON_PATH, WORDMARK_PATH } from "@/lib/logoPaths";

type Props = {
  className?: string;
  /** Height in px of the wordmark; width scales automatically. */
  height?: number;
  /** Use white wordmark on dark backgrounds. */
  inverted?: boolean;
  /** Hide the Rx tag (used in tight spaces). */
  hideRx?: boolean;
};

/**
 * DirectPeptidesRx logo: the Direct Peptides molecule mark + wordmark, with an "Rx" tag.
 * The wordmark inherits `currentColor` so it can sit on light or dark surfaces.
 */
export default function Logo({ className = "", height = 26, inverted = false, hideRx = false }: Props) {
  const width = (197 / 28) * height;
  return (
    <span
      className={`inline-flex items-center gap-2 ${inverted ? "text-white" : "text-navy"} ${className}`}
      aria-label="DirectPeptidesRx"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 197 28"
        width={width}
        height={height}
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path fill="currentColor" d={WORDMARK_PATH} />
        <path fill={inverted ? "#5EB0FF" : "#007EFF"} d={ICON_PATH} />
      </svg>
      {!hideRx && (
        <span
          className={`rounded-md px-1.5 font-mono text-[0.78em] font-medium leading-[1.45] tracking-wide ${
            inverted ? "bg-white/15 text-white" : "bg-blue text-white"
          }`}
          style={{ fontSize: height * 0.56 }}
        >
          Rx
        </span>
      )}
    </span>
  );
}
