 "use client";

import React from "react";

import { cn } from "../lib/cn";

type LogoProps = {
  className?: string;
  alt?: string;
  variant?: "default" | "inverse";
};

export function Logo({ className, alt = "Moss Removal Roofing", variant = "default" }: LogoProps) {
  return (
    <img
      src="/Nieuw%20project.jpg"
      alt={alt}
      className={cn(
        "h-10 w-auto",
        variant === "inverse" ? "brightness-0 invert" : undefined,
        className
      )}
      loading="eager"
      decoding="async"
    />
  );
}


