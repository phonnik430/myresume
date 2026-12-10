import Link from "next/link";
import React from "react";
import { ArrowUpRight, Gamepad2 } from "lucide-react";
import { resumeConfig } from "../../config/resumeConfig";
import { PageShell, PageHeader, PageFooter } from "../../components/ui";

const { profile, interests } = resumeConfig;

export default function HobbiesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Gaming · Music · Coding · Learning"
        icon={<Gamepad2 size={14} aria-hidden="true" />}
        title="Hobbies"
        subtitle="Four things I do away from the editor — pick one."
      />

      {interests.length > 0 ? (
        <ul className="mt-8 divide-y divide-[var(--border)]">
          {interests.map((interest, i) => (
            <li key={interest.name} data-reveal className="animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
              <Link
                href={interest.href}
                className="group flex min-h-11 items-center justify-between py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
              >
                <span className="flex items-center gap-3 text-lg transition-colors group-hover:text-[#7c3aed]">
                  <span className="icon-plain" aria-hidden="true">
                    {React.cloneElement(interest.icon as React.ReactElement<{ size?: number }>, { size: 20 })}
                  </span>
                  {interest.name}
                </span>
                <ArrowUpRight size={18} aria-hidden="true" className="text-[var(--muted)] transition-colors group-hover:text-[#7c3aed]" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 text-sm text-[var(--muted)]">
          <p>
            Nothing here yet. Add interests in{" "}
            <code className="font-mono">src/config/resumeConfig.tsx</code>{" "}
            and they show up here.
          </p>
        </div>
      )}

      <PageFooter name={profile.name} />
    </PageShell>
  );
}
