import { ArrowUpRight, Newspaper } from "lucide-react";

const LANGUAGE = new Intl.DisplayNames(["en"], { type: "language" });

// A pill for each article written about a project ("Novinky.cz wrote about
// it"), opening the article in a new tab; nothing if there are none. Get the
// articles with pressAbout() from press.js. `overlay` gives the pills a dark,
// blurred background, for when they sit on a photo.
export default function PressLinks({ articles, overlay = false, className = "" }) {
  if (articles.length === 0) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {articles.map((article) => (
        <a
          key={article.url}
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          hrefLang={article.lang}
          className={`group/press inline-flex w-fit max-w-full items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 sm:px-5 ${
            overlay
              ? "border-white/20 bg-black/60 backdrop-blur-sm hover:border-purple-400 hover:bg-black/75"
              : "border-white/15 hover:border-purple-400 hover:bg-purple-500/10"
          }`}
        >
          <Newspaper size={20} className="shrink-0 text-purple-300" aria-hidden="true" />
          <span>
            {article.outlet} wrote about it
            <span className="sr-only">
              : {article.project}, in {LANGUAGE.of(article.lang)}
            </span>
          </span>
          <ArrowUpRight
            size={16}
            className="shrink-0 text-purple-300 transition-transform group-hover/press:-translate-y-0.5 group-hover/press:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
}
