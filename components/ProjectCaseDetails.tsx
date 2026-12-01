import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { ProjectItem, ProjectMetric } from "@/data/types";
import type { Locale } from "@/lib/i18n";
import ScrollReveal from "@/components/ScrollReveal";

type ProjectCaseDetailsProps = {
  project: ProjectItem;
  section: "metadata" | "details";
  locale: Locale;
};

function CaseMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  return (
    <dl className="case-metrics">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <dt>{metric.label}</dt>
          <dd>{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function formatTools(tools: string[]) {
  if (tools.length <= 3) {
    return tools.join(", ");
  }

  return `${tools.slice(0, 3).join(", ")}\n${tools.slice(3).join(", ")}`;
}

export default function ProjectCaseDetails({
  project,
  section,
  locale,
}: ProjectCaseDetailsProps) {
  const ru = locale === "ru";
  const { breakdown, contribution, credits, metrics, teaser } = project;
  const extraVideo = teaser ?? breakdown;
  const extraVideoId = teaser ? "case-teaser" : "case-breakdown";
  const extraVideoTitleId = `${extraVideoId}-title`;
  const extraVideoTitle = teaser ? (ru ? "Тизер" : "Teaser") : (ru ? "Брейкдаун" : "VFX breakdown");

  if (section === "metadata") {
    if (contribution) {
      return (
        <>
          {extraVideo && (
            <div className="case-media-links">
              <a href={project.heroMedia.src} target="_blank" rel="noreferrer">
                {teaser
                  ? (ru ? "Полный выпуск на YouTube" : "Full episode on YouTube")
                  : (ru ? "Клип на YouTube" : "Music video on YouTube")}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={`#${extraVideoId}`}>
                {extraVideoTitle} <span>{extraVideo.duration}</span>
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          )}
          <section className="case-contribution" aria-labelledby="case-role-title">
            <div>
              <h2 id="case-role-title">{ru ? "Моя роль" : "My role"}</h2>
              <p>{contribution}</p>
            </div>
            <CaseMetrics metrics={metrics} />
          </section>
        </>
      );
    }

    return (
      <div className={credits?.length ? "grid gap-4 md:grid-cols-2 xl:grid-cols-4" : "grid gap-4 md:grid-cols-3"}>
        <article className="glass-chip p-4">
          <p className="case-meta-label">{ru ? "Роль" : "Roles"}</p>
          <p className="case-meta-value">{project.roles.join(", ")}</p>
        </article>
        {project.tools.length > 0 && (
          <article className="glass-chip p-4">
            <p className="case-meta-label">{ru ? "Инструменты" : "Tools"}</p>
            <p className="case-meta-value whitespace-pre-line">{formatTools(project.tools)}</p>
          </article>
        )}
        <article className="glass-chip p-4">
          <p className="case-meta-label">{ru ? "Направления" : "Disciplines"}</p>
          <p className="case-meta-value">{project.tags.join(" / ")}</p>
        </article>
        {credits?.map(({ label, value }) => (
          <article key={label} className="glass-chip p-4">
            <p className="case-meta-label">{label}</p>
            <p className="case-meta-value whitespace-pre-line">{value}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className={contribution ? "case-copy case-copy--compact" : "case-copy"}>
      {!contribution && (
        <section className="case-story">
          {[
            { title: ru ? "Задача" : "Challenge", text: project.challenge },
            { title: ru ? "Решение" : "Approach", text: project.solution },
            { title: ru ? "Результат" : "Outcome", text: project.result },
          ].map((item, index) => (
            <ScrollReveal key={item.title}>
              <article className="case-story-step">
                <div className="case-story-heading">
                  <span aria-hidden="true">0{index + 1}</span>
                  <h2>{item.title}</h2>
                </div>
                <div className="case-story-body">
                  <p className="whitespace-pre-line">{item.text}</p>
                  {index === 2 && <CaseMetrics metrics={metrics} />}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </section>
      )}
      {extraVideo && (
        <section id={extraVideoId} className="case-extra-video" aria-labelledby={extraVideoTitleId}>
          <div className="case-extra-video-heading">
            <h2 id={extraVideoTitleId}>{extraVideoTitle} <span>{extraVideo.duration}</span></h2>
            {extraVideo.sourceUrl && (
              <a href={extraVideo.sourceUrl} target="_blank" rel="noreferrer">
                {ru ? "Пост в Telegram" : "Telegram post"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
          <video controls playsInline preload="none" poster={extraVideo.poster} aria-labelledby={extraVideoTitleId}>
            <source src={extraVideo.src} type="video/mp4" />
          </video>
        </section>
      )}
      {contribution && credits && credits.length > 0 && (
        <section className="case-credits" aria-labelledby="case-credits-title">
          <h2 id="case-credits-title">
            {teaser ? (ru ? "Команда тизера" : "Teaser credits") : (ru ? "Команда" : "Credits")}
          </h2>
          <dl>
            {credits.map(({ label, value }) => (
              <div key={label} className="case-credit-row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
