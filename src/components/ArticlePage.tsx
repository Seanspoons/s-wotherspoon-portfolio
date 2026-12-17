import { useNavigate, useParams } from "react-router-dom";
import { useEffect, type ReactNode } from "react";
import { profile } from "../data/portfolio";
import { ARTICLES } from "./TechnicalWriting";
import HavenViewArticle from "./articles/HavenViewArticle";
import HavenViewV2Article from "./articles/HavenViewV2Article";

const ARTICLE_COMPONENTS: Record<string, ReactNode> = {
  "havenview-v2": <HavenViewV2Article />,
  "havenview-v1": <HavenViewArticle />,
};

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const meta = ARTICLES.find((n) => n.slug === slug);
  const content = slug ? ARTICLE_COMPONENTS[slug] : null;

  useEffect(() => {
    if (!meta) return;

    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    document.title = `${meta.title} | ${profile.name}`;
    if (description) description.content = meta.summary;

    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
    };
  }, [meta]);
  
  const handleBack = () => {
    navigate("/", { state: { scrollTo: "articles" } });
  };

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-10 space-y-4">
      <button
        type="button"
        onClick={handleBack}
        className="text-[11px] text-slate-500 hover:text-accent"
      >
        ← Back to articles
      </button>

      {!meta || !content ? (
        <p className="text-sm text-slate-600">
          Article not found. Try going back to articles on the home page.
        </p>
      ) : (
        <section className="space-y-5">
          <article className="rounded-2xl bg-paper p-6 md:p-8 shadow-sm ring-1 ring-primary/5 space-y-5">
            <header className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[11px] uppercase tracking-wide text-slate-500">
                <span>{meta.date}</span>
                <address className="ml-auto text-right not-italic">{profile.name}</address>
              </div>
              <h1 className="text-xl md:text-2xl font-semibold text-primary">
                {meta.title}
              </h1>
            </header>

            <div className="border-t border-slate-200 pt-4">
              {content}
            </div>
          </article>
        </section>
      )}
    </main>
  );
}
