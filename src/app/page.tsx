"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  Phone, MapPin, Mail,
  Briefcase, FolderCode, Languages, Target, PencilLine, ArrowUpRight,
} from "lucide-react";
import { resumeConfig } from "../config/resumeConfig";
import { PageShell } from "../components/ui";

const { profile, contact, frontendSkills, backendSkills, softwareSkills,
  interests, socials, experience, education, stats, currentFocus } = resumeConfig;

const statIcons = [Briefcase, FolderCode, Briefcase, Languages];
const focusIcons = [Target, PencilLine, Languages];

function SectionTitle({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="text-base font-semibold tracking-tight">
      {children}
      <span className="mt-2 block h-px w-10 rule-accent" aria-hidden="true" />
    </h2>
  );
}

function Skill({ name, level }: { name: string; level: number }) {
  return (
    <div data-reveal>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span>{name}</span>
        <span className="text-[var(--muted)]">{level}%</span>
      </div>
      <div
        className="h-1 overflow-hidden rounded-full bg-[var(--border)]"
        role="progressbar"
        aria-label={name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="skill-fill h-full rounded-full bg-[#7c3aed]" style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <PageShell>
      {/* ── Header ── */}
      <header className="border-b border-[var(--border)] pb-10">
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="animate-rise font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] [animation-delay:60ms]">
              {profile.role}
            </p>
            <h1 className="mt-2 animate-rise text-4xl font-semibold tracking-tight [animation-delay:120ms] md:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-4 max-w-xl animate-rise text-base leading-relaxed text-[var(--muted)] [animation-delay:180ms]">
              {profile.bio}
            </p>

            <p className="mt-6 animate-rise text-sm [animation-delay:240ms]">
              <a href={`mailto:${contact.email}`}
                className="font-medium text-[#7c3aed] underline underline-offset-4 transition-colors hover:text-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]">
                {contact.email}
              </a>
              <span className="mx-2 text-[var(--border)]" aria-hidden="true">|</span>
              <Link href="/coding"
                className="text-[var(--foreground)] underline underline-offset-4 transition-colors hover:text-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]">
                View projects
              </Link>
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 animate-rise [animation-delay:300ms]">
              {socials.filter((s) => s.href.trim()).map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]">
                    {React.cloneElement(s.icon as React.ReactElement<{ size?: number }>, { size: 16 })}
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative shrink-0 animate-rise [animation-delay:120ms]">
            <div className="relative h-28 w-28 overflow-hidden rounded border border-[var(--border)] md:h-32 md:w-32">
              <Image src={profile.image} alt={profile.name} fill priority
                className="object-cover" sizes="(max-width: 768px) 112px, 128px" />
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7c3aed]" aria-hidden="true" />
              Open to work
            </p>
          </div>
        </div>

        {/* Stats — plain list, no cards */}
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          {stats.map((stat, i) => {
            const Icon = statIcons[i] ?? Briefcase;
            return (
              <div key={stat.label} data-reveal className="flex items-baseline gap-2">
                <Icon size={14} aria-hidden="true" className="shrink-0 self-center text-[#7c3aed]" />
                <dd className="text-lg font-semibold" data-count data-value={stat.value}>{stat.value}</dd>
                <dt className="text-sm text-[var(--muted)]">
                  {stat.label} · {stat.unit}
                </dt>
              </div>
            );
          })}
        </dl>
      </header>

      {/* ── Sections ── */}
      <div className="mt-10 space-y-12">
        <section data-reveal aria-labelledby="experience">
          <SectionTitle id="experience">Experience</SectionTitle>
          <ol className="mt-5 space-y-5">
            {experience.map((exp) => (
              <li key={exp.role} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                <span className="shrink-0 font-mono text-xs text-[var(--muted)] sm:w-32 sm:pt-0.5">{exp.period}</span>
                <div className="min-w-0">
                  <h3 className="text-base font-medium">{exp.role} — {exp.company}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{exp.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section data-reveal aria-labelledby="education">
          <SectionTitle id="education">Education</SectionTitle>
          <ol className="mt-5 space-y-5">
            {education.map((edu) => (
              <li key={edu.degree} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                <span className="shrink-0 font-mono text-xs text-[var(--muted)] sm:w-32 sm:pt-0.5">{edu.period}</span>
                <div className="min-w-0">
                  <h3 className="text-base font-medium">{edu.degree} — {edu.school}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{edu.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section data-reveal aria-labelledby="stack">
          <SectionTitle id="stack">Technical stack</SectionTitle>
          <div className="mt-5 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Backend</h3>
              {backendSkills.map((s) => <Skill key={s.name} name={s.name} level={s.level} />)}
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Frontend</h3>
              {frontendSkills.map((s) => <Skill key={s.name} name={s.name} level={s.level} />)}
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-sm font-medium">Creative tools</h3>
            <div className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {softwareSkills.map((s) => <Skill key={s.name} name={s.name} level={s.level} />)}
            </div>
          </div>
        </section>

        <div className="grid gap-10 sm:grid-cols-2">
          <section data-reveal aria-labelledby="contact">
            <SectionTitle id="contact">Contact</SectionTitle>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone size={15} aria-hidden="true" className="text-[#7c3aed]" />
                <a href={contact.phoneHref} className="transition-colors hover:text-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]">{contact.phone}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} aria-hidden="true" className="text-[#7c3aed]" />
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]">{contact.email}</a>
              </li>
              <li className="flex items-center gap-2.5 text-[var(--muted)]">
                <MapPin size={15} aria-hidden="true" className="text-[#7c3aed]" />
                {contact.location}
              </li>
            </ul>
          </section>

          <section data-reveal aria-labelledby="focus">
            <SectionTitle id="focus">Current focus</SectionTitle>
            <ul className="mt-5 space-y-5">
              {currentFocus.map((focus, i) => {
                const Icon = focusIcons[i] ?? Target;
                return (
                  <li key={focus.title}>
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <Icon size={15} aria-hidden="true" className="text-[#7c3aed]" />
                      {focus.title}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{focus.description}</p>
                    <div className="mt-2">
                      <Skill name={`${focus.title} progress`} level={focus.progress} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <section data-reveal aria-labelledby="explore-heading">
          <SectionTitle id="explore-heading">Explore</SectionTitle>
          <nav aria-label="Explore" className="mt-5">
            <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {interests.map((interest) => (
                <li key={interest.name}>
                  <Link href={interest.href}
                    className="group flex min-h-11 items-center justify-between border-b border-[var(--border)] py-3 text-base transition-colors hover:text-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]">
                    <span className="flex items-center gap-2.5">
                      {React.cloneElement(interest.icon as React.ReactElement<{ size?: number }>, { size: 17 })}
                      {interest.name}
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" className="text-[var(--muted)] transition-colors group-hover:text-[#7c3aed]" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <section data-reveal className="border-t border-[var(--border)] pt-8">
          <blockquote className="text-lg italic leading-relaxed">
            “{profile.philosophy}”
          </blockquote>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Coding philosophy</p>
          <p className="mt-8 text-sm text-[var(--muted)]">© 2026 {profile.name} — All rights reserved</p>
        </section>
      </div>
    </PageShell>
  );
}
