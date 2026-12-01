"use client";

import {
  createElement,
  useEffect,
  useRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type Tag = "div" | "section" | "article" | "li";

type Props = HTMLAttributes<HTMLElement> & {
  as?: Tag;
  children: ReactNode;
  delay?: 1 | 2 | 3;
};

export function Reveal({
  as = "div",
  className = "",
  delay,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const delayClass = delay ? ` reveal-delay-${delay}` : "";

  return createElement(
    as,
    {
      ...rest,
      ref,
      className: `reveal${delayClass} ${className}`.trim(),
    },
    children,
  );
}
