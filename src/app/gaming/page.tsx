import { Gamepad2, Star } from "lucide-react";
import { resumeConfig } from "../../config/resumeConfig";
import { PageShell, PageHeader, PageFooter } from "../../components/ui";

export default function GamingPage() {
  const { gamingPage } = resumeConfig;
  if (!gamingPage) return null;

  const avg =
    gamingPage.games.reduce((s, g) => s + g.rating, 0) / gamingPage.games.length;

  return (
    <PageShell>
      <PageHeader
        eyebrow={`Player profile — ${gamingPage.title}`}
        icon={<Gamepad2 size={14} aria-hidden="true" />}
        title={gamingPage.title}
        subtitle={gamingPage.subtitle}
      />

      <p data-reveal className="mt-6 text-sm text-[var(--muted)]">
        {gamingPage.games.length} titles · Avg rating {avg.toFixed(1)}/5 ·{" "}
        {[...new Set(gamingPage.games.map((g) => g.genre))].join(", ")}
      </p>

      <ul className="mt-8 divide-y divide-[var(--border)]">
        {gamingPage.games.map((game, i) => (
          <li key={game.name} data-reveal className="animate-rise py-6" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="flex items-start justify-between gap-4">
              <h2 className="flex min-w-0 items-center gap-3 text-lg font-medium">
                <span className="icon-plain" aria-hidden="true">{game.icon}</span>
                <span className="truncate">{game.name}</span>
              </h2>
              <span className="flex shrink-0 gap-0.5 pt-1" role="img" aria-label={`Rated ${game.rating} out of 5`}>
                {[...Array(5)].map((_, s) => (
                  <Star
                    key={s}
                    size={15}
                    aria-hidden="true"
                    className={s < game.rating ? "fill-[#7c3aed] text-[#7c3aed]" : "text-[var(--border)]"}
                  />
                ))}
              </span>
            </div>

            <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm">
              <div className="flex gap-2">
                <dt className="text-[var(--muted)]">Genre</dt>
                <dd className="font-medium">{game.genre}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-[var(--muted)]">Playstyle</dt>
                <dd className="font-medium">{game.style}</dd>
              </div>
            </dl>

            <div className="mt-4 max-w-md">
              <div className="mb-1.5 flex items-baseline justify-between text-sm">
                <span className="text-[var(--muted)]">Skill mastery</span>
                <span>{game.rating * 20}%</span>
              </div>
              <div
                className="h-1 overflow-hidden rounded-full bg-[var(--border)]"
                role="progressbar"
                aria-label={`${game.name} mastery`}
                aria-valuenow={game.rating * 20}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="skill-fill h-full rounded-full bg-[#7c3aed]" style={{ width: `${game.rating * 20}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <PageFooter name={resumeConfig.profile.name} />
    </PageShell>
  );
}
