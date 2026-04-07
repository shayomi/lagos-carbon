"use client";

import { useEffect, useRef, useState } from "react";

interface StatBadgeProps {
  value: string;
  label: string;
  light?: boolean;
}

export function StatBadge({ value, label, light = false }: StatBadgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
    >
      <div
        className={`font-heading font-600 text-h2 stat-shimmer leading-none mb-1`}
        aria-label={`${value} ${label}`}
      >
        {value}
      </div>
      <div
        className={`text-xs font-body font-500 uppercase tracking-widest ${light ? "text-white/50" : "text-[#6B8F71]"}`}
      >
        {label}
      </div>
    </div>
  );
}
