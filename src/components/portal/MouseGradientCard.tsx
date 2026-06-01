"use client";

import { useRef, type ReactNode } from "react";

export function MouseGradientCard({
  children,
  className = "",
  gradientColor = "rgba(5, 150, 105, 0.15)",
  topBorderClass = "border-t-emerald-600",
}: {
  children: ReactNode;
  className?: string;
  gradientColor?: string;
  topBorderClass?: string;
}) {
  const layerRef = useRef<HTMLDivElement>(null);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const layer = layerRef.current;
    if (!layer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    layer.style.background = `radial-gradient(350px circle at ${x}px ${y}px, ${gradientColor}, transparent)`;
    layer.style.opacity = "1";
  }

  function onMouseLeave() {
    const layer = layerRef.current;
    if (!layer) return;
    layer.style.opacity = "0";
  }

  return (
    <div
      className={`group/card relative overflow-hidden rounded-xl border border-slate-100 bg-white p-6 shadow-sm border-t-[3px] ${topBorderClass} ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div
        ref={layerRef}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-150"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
