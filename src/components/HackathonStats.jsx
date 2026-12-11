import { useEffect, useState } from "react";
import { CodeXml, Flame, Medal, Trophy } from "lucide-react";
import { countAwards, isPodium, isWin } from "../data/hackathons";

const COUNT_UP_MS = 1200;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The stamp colors of the hackathon cards: gold, silver, bronze and purple.
const TONES = {
  purple: "border-purple-400/30 bg-purple-400/10 text-purple-300",
  gold: "border-yellow-400/30 bg-yellow-400/10 text-yellow-300",
  silver: "border-slate-300/30 bg-slate-300/10 text-slate-200",
  bronze: "border-orange-400/30 bg-orange-400/10 text-orange-300",
};

// Counts up from 0 when the page opens. Screen readers get the final value.
function CountUp({ value, suffix = "" }) {
  const [shown, setShown] = useState(() =>
    prefersReducedMotion() ? value : 0,
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    let startedAt; // time of the first frame, so t never goes below 0
    const step = (now) => {
      startedAt ??= now;
      const t = Math.min((now - startedAt) / COUNT_UP_MS, 1);
      setShown(Math.round(value * easeOutCubic(t)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      {/* The invisible final value reserves the width, so nothing shifts. */}
      <span aria-hidden="true" className="relative inline-block">
        <span className="invisible">
          {value}
          {suffix}
        </span>
        <span className="absolute inset-0 text-center">
          {shown}
          {suffix}
        </span>
      </span>
    </>
  );
}

function StatTile({ icon: Icon, tone, value, suffix, label, caption }) {
  return (
    <li className="flex flex-col items-center gap-3 rounded-2xl border border-purple-500/20 bg-gray-900/50 px-3 py-5 text-center backdrop-blur-md sm:py-6">
      <span className={`rounded-xl border p-2 ${TONES[tone]}`}>
        <Icon size={20} aria-hidden="true" />
      </span>
      <span className="font-syncopate text-3xl text-white sm:text-4xl">
        <CountUp value={value} suffix={suffix} />
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
          {label}
        </span>
        <span className="text-xs text-gray-500 sm:text-sm">{caption}</span>
      </span>
    </li>
  );
}

function LatestWin({ hackathon }) {
  const { event, year, project, awards } = hackathon;
  const first = awards.find((award) => award.place === 1);
  const title = awards.some((award) => award.overall)
    ? "Overall winner"
    : `1st place${first?.note ? ` (${first.note})` : ""}`;

  return (
    <p className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 px-5 py-2 text-center text-sm text-yellow-100 sm:rounded-full">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-300">
        <Trophy size={14} aria-hidden="true" />
        Latest win
      </span>
      <span>
        {title} at {event} {year} with {project}
      </span>
    </p>
  );
}

// Headline numbers for the Hackathons page, all computed from the data.
export default function HackathonStats({ hackathons }) {
  const total = hackathons.length;
  const wins = countAwards(hackathons, isWin);
  const podiums = countAwards(hackathons, isPodium);
  const since = Math.min(...hackathons.map((hackathon) => hackathon.year));
  // the data is newest first
  const latestWin = hackathons.find((hackathon) =>
    hackathon.awards.some(isWin),
  );

  return (
    <div className="flex flex-col items-center gap-6">
      <ul
        aria-label="Hackathon stats"
        className="grid w-full grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
      >
        <StatTile
          icon={CodeXml}
          tone="purple"
          value={total}
          label="Hackathons"
          caption={`since ${since}`}
        />
        <StatTile
          icon={Trophy}
          tone="gold"
          value={wins}
          label="Wins"
          caption="1st place finishes"
        />
        <StatTile
          icon={Medal}
          tone="silver"
          value={podiums}
          label="Podiums"
          caption="top-3 finishes"
        />
        <StatTile
          icon={Flame}
          tone="bronze"
          value={Math.round((wins / total) * 100)}
          suffix="%"
          label="Win rate"
          caption={`${wins} ${wins === 1 ? "win" : "wins"} in ${total} hackathons`}
        />
      </ul>
      {latestWin && <LatestWin hackathon={latestWin} />}
    </div>
  );
}
