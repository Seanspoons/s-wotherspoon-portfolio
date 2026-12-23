import { motion } from "framer-motion";
import { openSourceContributions } from "../data/portfolio";
import Section from "./Section";

export default function OpenSource() {
  return (
    <Section>
      <section id="open-source" className="space-y-4 scroll-mt-8">
        <h2 className="relative text-lg font-semibold text-primary after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-8 after:rounded after:bg-accent">
          Open Source
        </h2>

        {openSourceContributions.map((contribution) => (
          <motion.article
            key={contribution.href}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="space-y-3 rounded-xl bg-paper p-5 ring-1 ring-primary/5 transition-shadow hover:shadow-md hover:ring-primary/10 sm:p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-medium text-primary">
                {contribution.project}
                <span className="text-sm font-normal text-slate-500"> · {contribution.provider}</span>
              </h3>
              <p className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-violet-600" aria-hidden="true" />
                Merged · {contribution.merged}
              </p>
            </div>
            <div className="space-y-1 text-sm">
              <h4 className="font-semibold text-primary">{contribution.title}</h4>
              <p className="leading-relaxed text-slate-600">{contribution.summary}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ul className="flex flex-wrap gap-2">
                {contribution.tech.map((item) => (
                  <li key={item} className="rounded-full bg-surface px-2.5 py-1 text-[11px] text-primary/70">
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={contribution.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-visible-ring rounded text-sm font-medium text-primary underline decoration-accent underline-offset-4 hover:decoration-primary"
              >
                {contribution.hrefText} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.article>
        ))}
      </section>
    </Section>
  );
}
