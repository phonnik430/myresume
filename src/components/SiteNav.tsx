"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { resumeConfig } from "../config/resumeConfig";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/gaming", label: "Gaming" },
  { href: "/music", label: "Music" },
  { href: "/coding", label: "Coding" },
  { href: "/learning", label: "Learning" },
  { href: "/hobbies", label: "Hobbies" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const { profile, contact } = resumeConfig;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex max-w-4xl items-center gap-4 px-5 py-3">
        <Link
          href="/"
          aria-label={`${profile.name} — home`}
          className="min-w-0 shrink-0 truncate text-sm font-semibold transition-colors hover:text-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
        >
          {profile.name}
        </Link>

        <nav aria-label="Primary" className="min-w-0 flex-1 overflow-x-auto">
          <ul className="flex w-max items-center gap-1 md:w-auto md:justify-center">
            {LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center whitespace-nowrap px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed] ${
                      active
                        ? "font-semibold text-[#7c3aed] underline underline-offset-4"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={`mailto:${contact.email}`}
          className="shrink-0 text-sm font-medium text-[#7c3aed] underline underline-offset-4 transition-colors hover:text-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
