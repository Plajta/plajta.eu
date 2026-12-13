import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Hourglass } from "lucide-react";
import { pressAbout } from "../data/press";
import PlaceStamp from "./PlaceStamp";
import PressLinks from "./PressLinks";

const CARD =
  "group relative isolate flex h-96 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-gray-900 p-6 sm:h-[28rem] sm:p-8";

// A big card linking to a project, with its photo faded in the background.
// A project without a link is coming soon: gray and not clickable.
export default function ProjectCard({ project }) {
  const { name, description, image, imagePosition, link, award } = project;
  const comingSoon = !link;
  const external = !comingSoon && !link.startsWith("/");
  const action = !external
    ? "Explore project"
    : new URL(link).hostname === "github.com"
      ? "View on GitHub"
      : "Visit website";
  const Arrow = external ? ArrowUpRight : ArrowRight;
  // `image` and `imagePosition` are one value, or lists for several photos
  const photos = [image].flat();
  const positions = [imagePosition].flat();

  const content = (
    <>
      {/* The same shade over every photo, so different pictures look like a
          set: dimmed and desaturated, fading to black under the text.
          Several photos sit side by side, each cropped to its own panel. */}
      <div className="absolute inset-0 -z-10 flex gap-0.5 bg-black">
        {photos.map((src, i) => (
          <div key={src} className="relative flex-1 overflow-hidden">
            <img
              src={src}
              alt=""
              loading="lazy"
              style={positions[i] ? { objectPosition: positions[i] } : undefined}
              className={`absolute inset-0 h-full w-full object-cover brightness-75 saturate-[.85] transition-transform duration-700 ease-out ${
                comingSoon ? "grayscale" : "group-hover:scale-105"
              }`}
            />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/75 to-black/0"
      />

      {(award || comingSoon) && (
        <div className="mb-4">
          {comingSoon ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-400">
              <Hourglass size={14} aria-hidden="true" />
              Coming soon
            </span>
          ) : (
            <PlaceStamp {...award} />
          )}
        </div>
      )}
      <h2
        className={`font-syncopate text-3xl sm:text-4xl ${
          comingSoon ? "text-gray-400" : "text-white"
        }`}
      >
        {name}
      </h2>
      <p
        className={`mt-3 max-w-md text-base leading-relaxed ${
          comingSoon ? "text-gray-500" : "text-gray-300"
        }`}
      >
        {description}
      </p>
      {!comingSoon && (
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
          {action}
          <Arrow
            size={18}
            aria-hidden="true"
            className="text-purple-300 transition-transform group-hover:translate-x-1"
          />
        </span>
      )}
    </>
  );

  const focus =
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400";

  const card = comingSoon ? (
    <div className={CARD}>{content}</div>
  ) : external ? (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`${CARD} ${focus}`}
    >
      {content}
    </a>
  ) : (
    <Link to={link} className={`${CARD} ${focus}`}>
      {content}
    </Link>
  );

  // Articles about the project get a pill in the card's top corner. It is laid
  // over the card instead of put inside it, as a link can't contain a link.
  const articles = pressAbout(name);
  if (articles.length === 0) return card;
  return (
    <div className="relative">
      {card}
      <PressLinks
        articles={articles}
        overlay
        className="absolute top-6 right-6 z-10 justify-end sm:top-8 sm:right-8"
      />
    </div>
  );
}
