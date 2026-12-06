// Class names of the Button variants, shared with elements that cannot be a <Button>.
export type Variant = "primary" | "ghost";
export type Size = "md" | "sm";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded font-semibold whitespace-nowrap disabled:opacity-50";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-marker text-on-marker hover:opacity-90",
  ghost: "border border-line text-fg hover:border-accent hover:text-accent",
};

const SIZES: Record<Size, string> = {
  md: "px-4 py-2.5 text-sm",
  sm: "px-3 py-1.5 text-xs",
};

export function buttonClass(variant: Variant = "ghost", size: Size = "md", extra = ""): string {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${extra}`.trim();
}

