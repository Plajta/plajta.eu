import { useId, useState } from "react";
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  Globe,
  Hourglass,
  Medal,
  Trophy,
} from "lucide-react";
import LogoGithub from "../assets/logo_github";
import Carousel from "./Carousel";
import Collapse from "./Collapse";

// Gold, silver, bronze, and the site's purple accent for 4th place.
const PLACE_STYLES = {
  1: "border-yellow-400/40 bg-yellow-400/10 text-yellow-300",
  2: "border-slate-300/40 bg-slate-300/10 text-slate-200",
  3: "border-orange-400/40 bg-orange-400/10 text-orange-300",
  4: "border-purple-400/40 bg-purple-400/10 text-purple-300",
};
const OVERALL_STYLE = "border-yellow-300 bg-yellow-400 text-black";
const ORDINALS = { 1: "1st", 2: "2nd", 3: "3rd" };

function PlaceStamp({ place, note, overall = false }) {
  const Icon = overall || place === 1 ? Trophy : place <= 3 ? Medal : Award;
  const style = overall ? OVERALL_STYLE : PLACE_STYLES[place];
  const text = overall
    ? "Overall winner"
    : `${ORDINALS[place] ?? `${place}th`} place`;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${style}`}
    >
      <Icon size={14} aria-hidden="true" />
      {text}
      {note && (
        <span className="font-medium normal-case tracking-normal opacity-80">
          · {note}
        </span>
      )}
    </span>
  );
}

function ProjectLink({ link }) {
  if (!link) {
    return (
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm text-gray-500">
        <Hourglass size={16} aria-hidden="true" />
        Repository coming soon
      </span>
    );
  }

  const url = new URL(link);
  const isGithub = url.hostname === "github.com";
  const path = url.pathname.replace(/\/$/, "");
  // On phones the GitHub logo already says where the link goes, so the
  // "github.com" part is dropped to keep e.g. "Plajta/Dranyk" readable.
  const label = isGithub ? (
    <>
      <span className="hidden sm:inline">github.com/</span>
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
      className="group inline-flex w-fit max-w-full items-center gap-3 rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2.5 font-mono text-sm text-white transition-colors hover:border-purple-400 hover:bg-purple-500/20"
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

export default function HackathonCard({ hackathon, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const { event, project, projectNote, awards, link, description, images } =
    hackathon;

  return (
    <article className="rounded-2xl border border-purple-500/20 bg-gray-900/50 backdrop-blur-md transition-colors hover:border-purple-500/40">
      <h3>
        <button
          type="button"
          onClick={() => setOpen(!open)}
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
        <div className="grid grid-cols-1 gap-6 border-t border-white/5 p-5 sm:p-6 md:grid-cols-2 md:items-start">
          <div className="flex flex-col gap-6">
            <p className="text-base leading-relaxed text-gray-400">
              {description}
            </p>
            <ProjectLink link={link} />
          </div>
          <Carousel images={images} label={`${project} photos`} />
        </div>
      </Collapse>
    </article>
  );
}
