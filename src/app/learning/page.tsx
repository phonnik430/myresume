import { BookOpen } from "lucide-react";
import { resumeConfig } from "../../config/resumeConfig";
import { PageShell, PageHeader, PageFooter } from "../../components/ui";

export default function LearningPage() {
  const { learningPage } = resumeConfig;
  if (!learningPage) return null;

  const totalSkills = learningPage.sections.reduce((s, sec) => s + sec.skills.length, 0);

  return (
    <PageShell>
      <PageHeader
        eyebrow={`Self learning — ${learningPage.title}`}
        icon={<BookOpen size={14} aria-hidden="true" />}
        title={learningPage.title}
        subtitle={learningPage.subtitle}
      />

      <p data-reveal className="mt-6 text-sm text-[var(--muted)]">
        {learningPage.sections.length} areas · {totalSkills} skills tracked
      </p>

      <div className="mt-8 space-y-10">
        {learningPage.sections.map((section) => (
          <section key={section.title} data-reveal aria-label={section.title}>
            <h2 className="text-base font-semibold tracking-tight">
              {section.title}
              <span className="mt-2 block h-px w-10 rule-accent" aria-hidden="true" />
            </h2>
            <ul className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {section.skills.map((skill) => (
                <li key={skill.name}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="icon-plain" aria-hidden="true">{skill.icon}</span>
                      <span className="truncate">{skill.name}</span>
                    </span>
                    <span className="shrink-0 text-[var(--muted)]">{skill.progress}%</span>
                  </div>
                  <div
                    className="h-1 overflow-hidden rounded-full bg-[var(--border)]"
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="skill-fill h-full rounded-full bg-[#7c3aed]"
                      style={{ width: `${skill.progress}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <PageFooter name={resumeConfig.profile.name} />
    </PageShell>
  );
}
