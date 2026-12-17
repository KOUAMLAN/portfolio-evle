import React from "react";

const DROP = new Set([
  "initial",
  "animate",
  "exit",
  "transition",
  "whileInView",
  "whileHover",
  "whileTap",
  "whileFocus",
  "viewport",
  "variants",
  "layout",
  "layoutId",
]);

type MotionProps = React.AllHTMLAttributes<HTMLElement> & {
  initial?: unknown;
  animate?: unknown;
  exit?: unknown;
  transition?: unknown;
  whileInView?: unknown;
  whileHover?: unknown;
  whileTap?: unknown;
  whileFocus?: unknown;
  viewport?: unknown;
  variants?: unknown;
  layout?: unknown;
  layoutId?: unknown;
};

function create(tag: keyof React.ReactHTML) {
  return React.forwardRef<HTMLElement, MotionProps>(function MotionShim(props, ref) {
    const next: Record<string, unknown> = { ref };
    for (const [key, value] of Object.entries(props)) {
      if (!DROP.has(key)) next[key] = value;
    }
    return React.createElement(tag, next);
  });
}

export const motion = {
  a: create("a"),
  article: create("article"),
  button: create("button"),
  div: create("div"),
  h2: create("h2"),
  p: create("p"),
};

export function AnimatePresence({ children }: { children?: React.ReactNode }) {
  return <>{children}</>;
}
