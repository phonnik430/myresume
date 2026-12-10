import type { ReactNode } from "react";

/** Plain document frame. No orbs, no grid, no glow. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen pb-20">
      <div className="mx-auto max-w-4xl px-5 pt-10 md:pt-14">{children}</div>
    </main>
  );
}

export function PageHeader({
  eyebrow,
  icon,
  title,
  subtitle,
}: {
  eyebrow: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <header data-reveal className="animate-rise border-b border-[var(--border)] pb-8">
      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
        {icon} {eyebrow}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--muted)]">{subtitle}</p>
    </header>
  );
}

export function PageFooter({ name }: { name: string }) {
  return (
    <footer className="mt-14 border-t border-[var(--border)] pt-6">
      <p className="text-sm text-[var(--muted)]">© 2026 {name}</p>
    </footer>
  );
}
