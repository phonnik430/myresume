"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import type React from "react";
import { ArrowLeft } from "lucide-react";
import { resumeConfig } from "@/config/resumeConfig";

declare global {
  interface Window {
    is404?: boolean;
  }
}

export default function NotFound() {
  const { image, title, description } = resumeConfig.notFoundPage;

  useEffect(() => {
    // Stop background music when entering 404 page
    window.is404 = true;
    window.dispatchEvent(new Event('music:stop'));

    // Resume background music when leaving 404 page
    return () => {
      window.is404 = false;
      window.dispatchEvent(new Event('music:play'));
    };
  }, []);

  function goBack(e: React.MouseEvent<HTMLButtonElement>) {
    // Prefer real history so we never spawn a new tab.
    if (window.history.length > 1) {
      e.preventDefault();
      window.history.back();
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Error 404</p>

      {/* Decorative image — decorative alt="" so screen readers skip it */}
      <Image
        src={image}
        alt=""
        aria-hidden="true"
        width={400}
        height={300}
        unoptimized
        className="mt-6 h-auto w-full max-w-sm"
      />

      <h1 className="mt-8 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
      <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{description}</p>

      <p className="mt-8 text-sm">
        <button
          type="button"
          onClick={goBack}
          className="mr-4 inline-flex min-h-11 items-center gap-1.5 font-medium text-[#7c3aed] underline underline-offset-4 transition-colors hover:text-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
        >
          <ArrowLeft size={15} aria-hidden="true" /> Go back
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-[var(--foreground)] underline underline-offset-4 transition-colors hover:text-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
        >
          Go to home
        </Link>
      </p>
    </main>
  );
}
