import React from "react";

interface LegalPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  effective?: string;
  updated: string;
  children: React.ReactNode;
}

export function LegalPage({
  eyebrow,
  title,
  intro,
  effective,
  updated,
  children,
}: LegalPageProps) {
  return (
    <article className="mx-auto max-w-3xl px-5 sm:px-8">
      <p className="text-xs font-medium tracking-[0.2em] text-pine uppercase">{eyebrow}</p>
      <h1 className="mt-4 font-serif text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>
      <p className="mt-8 border-t border-line pt-4 text-sm text-muted">
        {effective ? `Effective ${effective}. ` : ""}Last updated {updated}.
      </p>
      <div className="mt-10 space-y-10">{children}</div>
    </article>
  );
}

interface LegalSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export function LegalSection({ id, title, children }: LegalSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2
        id={`${id}-title`}
        className="font-serif text-2xl leading-snug font-semibold text-ink sm:text-3xl"
      >
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-muted">{children}</div>
    </section>
  );
}
