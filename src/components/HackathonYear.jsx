import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import Collapse from "./Collapse";
import HackathonCard from "./HackathonCard";
import { countAwards, isWin } from "../data/hackathons";

const count = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

// One year on the Hackathons page: a big year heading that opens and closes
// the cards of that year's hackathons.
export default function HackathonYear({ year, hackathons, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const wins = countAwards(hackathons, isWin);
  const summary = [
    count(hackathons.length, "hackathon"),
    wins > 0 && count(wins, "win"),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <section>
      <h2>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full cursor-pointer items-center gap-4 rounded-xl py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
            <span className="font-syncopate text-3xl text-white transition-colors group-hover:text-purple-300 sm:text-4xl">
              {year}
            </span>
            {/* A border (snapped to whole pixels) faded out with a mask; a 1px
                gradient bar renders unevenly at fractional positions. */}
            <span
              aria-hidden="true"
              className="hidden flex-1 border-t border-purple-500/50 [mask-image:linear-gradient(to_right,black,transparent)] sm:block"
            />
            <span className="text-sm text-gray-400 sm:text-base">
              {summary}
            </span>
          </span>
          <span className="shrink-0 rounded-full border border-white/10 p-1.5 text-gray-400 transition-colors group-hover:border-purple-400/50 group-hover:text-white">
            <ChevronDown
              size={20}
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </span>
        </button>
      </h2>

      <Collapse id={panelId} open={open}>
        <div className="flex flex-col gap-4 pt-2 pb-8 sm:gap-6">
          {hackathons.map((hackathon, i) => (
            <HackathonCard
              key={`${hackathon.event} ${hackathon.project}`}
              hackathon={hackathon}
              defaultOpen={defaultOpen && i === 0}
            />
          ))}
        </div>
      </Collapse>
    </section>
  );
}
