"use client";

import type { ReactNode } from "react";

interface PlatformContainerProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const containerSizes = {
  sm: "max-w-3xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
};

export default function PlatformContainer({
  children,
  className = "",
  size = "lg",
}: PlatformContainerProps) {
  return (
    <div
      className={`mx-auto w-full ${containerSizes[size]} px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}