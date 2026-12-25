import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"img">, "src" | "alt"> & {
  variant?: "stacked" | "horizontal" | "mark" | "wordmark";
  tone?: "black" | "white";
  decorative?: boolean;
};

/** Copy assets/logos to public/brand/logos in each app. */
export function BrandLogo({ variant = "horizontal", tone = "black", decorative = false, className, ...props }: Props) {
  return (
    <img {...props} src={`/brand/logos/threadaxe-${variant}-${tone}.svg`}
      alt={decorative ? "" : "ThreadAxe"}
      className={className} style={{ display: "block", maxWidth: "100%", height: "auto", ...props.style }} />
  );
}
