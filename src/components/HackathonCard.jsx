import { useId, useState } from "react";
import { ArrowUpRight, ChevronDown, Globe, Hourglass } from "lucide-react";
import LogoGithub from "../assets/logo_github";
import { pressAbout } from "../data/press";
import Carousel from "./Carousel";
import Collapse from "./Collapse";
import PlaceStamp from "./PlaceStamp";
import PressLinks from "./PressLinks";

function ProjectLink({ link }) {
  if (!link) {
    return (
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 font-mono text-sm text-gray-500 sm:px-5">
        <Hourglass size={16} aria-hidden="true" />
        Repository coming soon
      </span>
    );
  }

  const url = new URL(link);
  const isGithub = url.hostname === "github.com";
  const path = url.pathname.replace(/\/$/, "");
  // Where the link sits in a narrow column (on phones, and on tablets, where
  // the card splits into two columns) the GitHub logo already says where the
  // link goes, so the "github.com" part is dropped to keep e.g.
  // "Plajta/PlzenskyPoharPravdy" from being cut off.
  const label = isGithub ? (
    <>
      <span className="hidden sm:inline md:hidden lg:inline">github.com/</span>
      {path.slice(1)}
    </>
  ) : (
    `${url.hostname}${path}`
  );

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex w-fit max-w-full items-center gap-3 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2.5 font-mono text-sm text-white transition-colors hover:border-purple-400 hover:bg-purple-500/20 sm:px-5"
    >
      {isGithub ? (
        <LogoGithub className="h-5 w-5 shrink-0" />
      ) : (
        <Globe size={20} className="shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">{label}</span>
      <ArrowUpRight
        size={16}
        className="shrink-0 text-purple-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

// A project split across several GitHub repositories, as one pill: the GitHub
// logo, then a short link per repository, e.g. "App | Firmware | Server". The
// logo is part of the first link, so hovering that link highlights it too.
function RepoLinks({ repos }) {
  return (
    <div className="inline-flex w-fit max-w-full items-stretch rounded-full border border-purple-500/30 bg-purple-500/10 font-mono text-sm text-white">
      {repos.map(({ label, url }, i) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-3 px-3 py-2.5 transition-colors first:rounded-l-full first:pl-4 last:rounded-r-full last:pr-4 hover:bg-purple-500/20 sm:first:pl-5 sm:last:pr-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-400 ${
            i > 0 ? "border-l border-purple-500/30" : ""
          }`}
        >
          {i === 0 && (
            <LogoGithub className="h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          {label}
          <span className="sr-only"> repository on GitHub</span>
        </a>
      ))}
    </div>
  );
}

export default function HackathonCard({ hackathon, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  // The photos are added when the card is first opened, so a closed card
  // downloads none of them. They then stay, so reopening the card is instant.
  const [showPhotos, setShowPhotos] = useState(defaultOpen);
  const panelId = useId();
  const { event, project, projectNote, awards, link, description, images } =
    hackathon;
  // A hackathon we have no photos of gets no carousel: its text then has the
  // card to itself, kept to a readable line length.
  const hasPhotos = images.length > 0;

  return (
    <article className="rounded-2xl border border-purple-500/20 bg-gray-900/50 backdrop-blur-md transition-colors hover:border-purple-500/40">
      <h3>
        <button
          type="button"
          onClick={() => {
            setOpen(!open);
            setShowPhotos(true);
          }}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full cursor-pointer items-start gap-4 rounded-2xl p-5 text-left sm:p-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-400"
        >
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-xl font-bold text-white sm:text-2xl">
                {event}
              </span>
              {awards.map((award, i) => (
                <PlaceStamp key={i} {...award} />
              ))}
            </span>
            <span className="mt-2 block font-mono text-base text-purple-300 sm:text-lg">
              {project}
              {projectNote && (
                <span className="font-sans text-sm text-gray-500">
                  {" "}
                  · {projectNote}
                </span>
              )}
            </span>
          </span>
          <span className="mt-0.5 shrink-0 rounded-full border border-white/10 p-1.5 text-gray-400">
            <ChevronDown
              size={20}
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </span>
        </button>
      </h3>

      <Collapse id={panelId} open={open}>
        <div
          className={`grid grid-cols-1 gap-6 border-t border-white/5 p-5 sm:p-6 md:items-start ${
            hasPhotos ? "md:grid-cols-2" : ""
          }`}
        >
          <div className={`flex flex-col gap-6 ${hasPhotos ? "" : "max-w-2xl"}`}>
            <p className="text-base leading-relaxed text-gray-400">
              {description}
            </p>
            <div className="flex flex-col gap-3">
              {Array.isArray(link) ? (
                <RepoLinks repos={link} />
              ) : (
                <ProjectLink link={link} />
              )}
              <PressLinks articles={pressAbout(project)} />
            </div>
          </div>
          {hasPhotos && showPhotos && (
            <Carousel images={images} label={`${project} photos`} />
          )}
        </div>
      </Collapse>
    </article>
  );
}
