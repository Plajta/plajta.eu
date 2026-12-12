import { Award, Medal, Trophy } from "lucide-react";

// Gold, silver, bronze, and the site's purple accent for 4th place.
const PLACE_STYLES = {
  1: "border-yellow-400/40 bg-yellow-400/10 text-yellow-300",
  2: "border-slate-300/40 bg-slate-300/10 text-slate-200",
  3: "border-orange-400/40 bg-orange-400/10 text-orange-300",
  4: "border-purple-400/40 bg-purple-400/10 text-purple-300",
};
const OVERALL_STYLE = "border-yellow-300 bg-yellow-400 text-black";
const ORDINALS = { 1: "1st", 2: "2nd", 3: "3rd" };

// A rounded placement stamp such as "1st place · audience vote".
export default function PlaceStamp({ place, note, overall = false }) {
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
