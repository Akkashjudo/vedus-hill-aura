import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "gold" | "forest" | "outline" | "ghost-light";

const base =
  "magnetic-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 whitespace-nowrap";

const variants: Record<Variant, string> = {
  gold: "bg-gold-gradient text-pine-950 shadow-gold hover:brightness-105",
  forest: "bg-pine-800 text-stone-50 shadow-soft hover:bg-pine-700",
  outline: "border border-pine-800/30 text-pine-900 hover:bg-pine-900 hover:text-stone-50",
  "ghost-light": "border border-white/40 text-white hover:bg-white/10",
};

export function Button({
  href,
  variant = "gold",
  children,
  className = "",
  onClick,
  icon,
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  icon?: ReactNode;
}) {
  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const classes = `${base} ${variants[variant]} ${className}`;

  if (isExternal) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {icon}
      {children}
    </Link>
  );
}
