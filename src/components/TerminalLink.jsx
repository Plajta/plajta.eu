import { Link } from "react-router-dom";

const LINK_STYLE =
  "rounded-sm text-white underline decoration-purple-500/60 underline-offset-4 " +
  "transition-colors hover:text-purple-400 hover:decoration-purple-400 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400";

// A link in terminal text. `to` is a page of this site ("/team") or an
// external URL, which opens in a new tab. It is underlined so it reads as a
// link on touch screens too, where nothing changes on hover.
export default function TerminalLink({ to, children }) {
  if (to.startsWith("/")) {
    return (
      <Link to={to} className={LINK_STYLE}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} target="_blank" rel="noopener noreferrer" className={LINK_STYLE}>
      {children}
    </a>
  );
}
