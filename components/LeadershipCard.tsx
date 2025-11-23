import { ReactNode } from "react";
import clsx from "clsx";

export type LeadershipCardProps = {
  title: string;
  description: string;
  traits: string[];
  accent?: "primary" | "accent";
  icon: ReactNode;
};

export function LeadershipCard({
  title,
  description,
  traits,
  accent = "primary",
  icon
}: LeadershipCardProps) {
  return (
    <article
      className={clsx(
        "rounded-3xl border border-slate-800/70 bg-slate-900/60 p-7 transition hover:border-slate-700 hover:bg-slate-900/80",
        accent === "primary" ? "shadow-[0_20px_45px_-25px_rgb(15_118_110_/_70%)]" : "shadow-[0_20px_45px_-25px_rgb(249_115_22_/_70%)]"
      )}
    >
      <header className="mb-5 flex items-center gap-4">
        <span
          className={clsx(
            "flex h-12 w-12 items-center justify-center rounded-full text-2xl",
            accent === "primary" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
          )}
        >
          {icon}
        </span>
        <h3 className="text-xl font-semibold text-slate-50">{title}</h3>
      </header>
      <p className="mb-4 text-sm leading-relaxed text-slate-300">{description}</p>
      <ul className="space-y-2 text-sm text-slate-200">
        {traits.map((trait) => (
          <li
            key={trait}
            className="flex items-start gap-2 rounded-xl bg-slate-950/50 px-4 py-2"
          >
            <span className="mt-1 inline-block h-2 w-2 rounded-full bg-accent" />
            <span className="leading-relaxed">{trait}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
