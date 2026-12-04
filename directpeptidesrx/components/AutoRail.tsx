"use client";

import { useEffect, useRef } from "react";

/**
 * Horizontal rail that drifts on its own in an endless loop.
 * Children render twice so the loop is seamless; the second copy is hidden from assistive tech.
 * Pauses while hovered, touched or focused, stays swipeable, and stands still for prefers-reduced-motion.
 */
export default function AutoRail({
  children,
  speed = 32,
  className = "",
  innerClassName = "",
}: {
  children: React.ReactNode;
  /** Pixels per second */
  speed?: number;
  className?: string;
  innerClassName?: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el || !first.current || !second.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let paused = false;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;
    let pos = el.scrollLeft;
    let last = performance.now();
    let raf = 0;

    const loopWidth = () => second.current!.offsetLeft - first.current!.offsetLeft;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!paused && document.visibilityState === "visible") {
        const w = loopWidth();
        pos += (speed * dt) / 1000;
        if (w > 0 && pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };

    const pause = () => {
      clearTimeout(resumeTimer);
      paused = true;
    };
    const resume = (delay = 0) => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        // Pick up from wherever the visitor swiped to, wrapped into the first copy.
        const w = loopWidth();
        pos = w > 0 ? el.scrollLeft % w : el.scrollLeft;
        el.scrollLeft = pos;
        last = performance.now();
        paused = false;
      }, delay);
    };

    const onEnter = () => pause();
    const onLeave = () => resume(400);
    const onTouchStart = () => pause();
    const onTouchEnd = () => resume(2500);
    const onFocusIn = () => pause();
    const onFocusOut = () => resume(400);
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        pause();
        resume(2500);
      }
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    el.addEventListener("wheel", onWheel, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("wheel", onWheel);
    };
  }, [speed]);

  return (
    <div ref={scroller} className={`overflow-x-auto no-scrollbar ${className}`}>
      <div className={`flex w-max ${innerClassName}`}>
        <div ref={first} className="flex gap-5 pr-5">
          {children}
        </div>
        <div ref={second} className="flex gap-5 pr-5" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
