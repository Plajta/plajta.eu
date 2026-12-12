// Animated show/hide panel for a disclosure button (aria-controls={id}).
// The height animates by switching the grid row between 0fr and 1fr; while
// closed, the content is inert, so it can't be focused or read out.
export default function Collapse({ id, open, children }) {
  return (
    <div
      id={id}
      inert={!open}
      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}
