import TerminalLink from "./TerminalLink";

const BORDER_STYLE = "text-gray-600";

// Border characters are just drawing: screen readers skip them.
function Border({ children }) {
  return (
    <span aria-hidden="true" className={BORDER_STYLE}>
      {children}
    </span>
  );
}

// One cell: "| " + text padded to the column width + " ", and the closing "|"
// after the last column.
function Cell({ as: Tag = "td", width, last, text, className = "", children, ...props }) {
  return (
    <Tag className={`text-left font-normal ${className}`} {...props}>
      <Border>| </Border>
      {children}
      {" ".repeat(width - text.length + 1)}
      {last && <Border>|</Border>}
    </Tag>
  );
}

// A table drawn with plain ASCII characters, the way a database shell prints a
// query result. Each column is { title, cell: (row) => cell } and each cell is
// { text, link?, className? }: `link` makes the text a TerminalLink. Columns
// are padded to their longest text, so they line up in any monospace font.
// It is a real <table>, so screen readers read it as one.
export default function AsciiTable({ caption, columns, rows, className = "" }) {
  const cells = rows.map((row) => columns.map((column) => column.cell(row)));
  const widths = columns.map((column, i) =>
    Math.max(column.title.length, ...cells.map((rowCells) => rowCells[i].text.length)),
  );
  const last = columns.length - 1;

  // +----------+-------------+
  const rule = (
    <tr aria-hidden="true" className={BORDER_STYLE}>
      {widths.map((width, i) => (
        <td key={i}>{"+" + "-".repeat(width + 2) + (i === last ? "+" : "")}</td>
      ))}
    </tr>
  );

  return (
    // Scrolls sideways instead of widening the page if it ever gets too wide.
    <div className={`max-w-full overflow-x-auto ${className}`}>
      <table className="whitespace-pre">
        <caption className="sr-only">{caption}</caption>
        <thead>
          {rule}
          <tr>
            {columns.map((column, i) => (
              <Cell
                key={column.title}
                as="th"
                scope="col"
                width={widths[i]}
                last={i === last}
                text={column.title}
                className="text-purple-400"
              >
                {column.title}
              </Cell>
            ))}
          </tr>
          {rule}
        </thead>
        <tbody>
          {cells.map((rowCells, row) => (
            <tr key={row}>
              {rowCells.map((cell, i) => (
                <Cell
                  key={columns[i].title}
                  as={i === 0 ? "th" : "td"}
                  scope={i === 0 ? "row" : undefined}
                  width={widths[i]}
                  last={i === last}
                  text={cell.text}
                  className={cell.className}
                >
                  {cell.link ? <TerminalLink to={cell.link}>{cell.text}</TerminalLink> : cell.text}
                </Cell>
              ))}
            </tr>
          ))}
          {rule}
        </tbody>
      </table>
    </div>
  );
}
