import { Link } from "react-router-dom";

// Blue and underlined, the way people expect a link to look: no other terminal
// text is blue, so links stand out from it at a glance, on touch screens too,
// where nothing changes on hover.
const LINK_STYLE =
  "rounded-sm text-sky-400 underline decoration-sky-400 decoration-2 underline-offset-4 " +
  "transition-colors hover:text-sky-300 hover:decoration-sky-300 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400";

// A link in terminal text. `to` is a page of this site ("/team") or an
// external URL, which opens in a new tab.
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
