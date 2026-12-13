import AsciiTable from "../components/AsciiTable";
import Footer from "../components/Footer";
import Terminal from "../components/Terminal";
import TerminalCommand from "../components/TerminalCommand";
import TerminalLink from "../components/TerminalLink";
import { countAwards, hackathons, isWin } from "../data/hackathons";
import { press } from "../data/press";
import { projects } from "../data/projects";

const SITE = "plajta.eu";
const GITHUB = "https://github.com/Plajta";
const MUTED = "text-gray-500";

const firstYear = Math.min(...hackathons.map((hackathon) => hackathon.year));
const wins = countAwards(hackathons, isWin);

// "2026-04-26" -> "Apr 2026"
const monthYear = (date) =>
  new Date(date).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

// The text of a project's link: in full for the wide table, or short for the
// narrow one. "/plajtime" -> "plajta.eu/plajtime" or "/plajtime";
// "https://github.com/Plajta/sisyphus" -> "github.com/Plajta/sisyphus" or "GitHub".
function linkCell(project, full) {
  const { link } = project;
  if (!link) return { text: "coming soon", className: MUTED };
  if (link.startsWith("/")) return { text: full ? SITE + link : link, link };
  const url = new URL(link);
  if (full) return { text: (url.host + url.pathname).replace(/\/$/, ""), link };
  return { text: url.host === "github.com" ? "GitHub" : url.host, link };
}

const nameColumn = {
  title: "PROJECT",
  cell: (project) => ({ text: project.name, className: project.link ? "text-white" : MUTED }),
};
const aboutColumn = {
  title: "ABOUT",
  cell: (project) => ({ text: project.tagline ?? "", className: project.link ? "" : MUTED }),
};

// Phones get the two narrow columns, wide screens the taglines and full links.
const NARROW_COLUMNS = [nameColumn, { title: "LINK", cell: (project) => linkCell(project, false) }];
const WIDE_COLUMNS = [nameColumn, aboutColumn, { title: "LINK", cell: (project) => linkCell(project, true) }];

// The output of a command, with half an empty line after it.
function Output({ children }) {
  return <div className="mb-[0.5lh]">{children}</div>;
}

// "→ plajta.eu/team". A long link, like a headline, wraps without leaving a
// lone word on its last line.
function GoTo({ to, children }) {
  return (
    <div className="text-pretty">
      <span aria-hidden="true" className="text-purple-500/90">
        →{" "}
      </span>
      <TerminalLink to={to}>{children}</TerminalLink>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex flex-1 flex-col">
        <section id="hero" className="relative z-10 flex flex-1 flex-col
          items-center justify-center pt-24 pb-8">
          <Terminal title="Terminal">
            <TerminalCommand command="cat ./who_are_we.txt">
              <Output>
                <div className="text-pretty">
                  We're a student team that makes crazy ideas happen, often in
                  48 hours or less.
                </div>
                <GoTo to="/team">{SITE}/team</GoTo>
              </Output>
            </TerminalCommand>

            <TerminalCommand command="cat ./what_we_do.txt">
              <Output>
                <div className="text-pretty">
                  We work on open-source hardware, software, robotics and
                  embedded systems. Whether it's for profit or for a good
                  cause, if the problem is interesting, we're in.
                </div>
                <AsciiTable
                  caption="Our projects"
                  columns={NARROW_COLUMNS}
                  rows={projects}
                  className="my-[0.5lh] lg:hidden"
                />
                <AsciiTable
                  caption="Our projects"
                  columns={WIDE_COLUMNS}
                  rows={projects}
                  className="my-[0.5lh] hidden lg:block"
                />
                <GoTo to="/projects">{SITE}/projects</GoTo>
              </Output>
            </TerminalCommand>

            <TerminalCommand command="cat ./hackathons.txt">
              <Output>
                <div className="text-pretty">
                  We've competed in {hackathons.length} hackathons since{" "}
                  {firstYear} and brought home {wins} {wins === 1 ? "win" : "wins"}.
                  Most of what we built there is on our GitHub.
                </div>
                <GoTo to="/hackathons">{SITE}/hackathons</GoTo>
                <GoTo to={GITHUB}>github.com/Plajta</GoTo>
              </Output>
            </TerminalCommand>

            <TerminalCommand command="cat ./press.txt">
              <Output>
                <ul>
                  {press.map((article) => (
                    <li key={article.url} className="mb-[0.5lh] last:mb-0">
                      <div className="text-pretty">
                        <span className="text-white">{article.outlet}</span>{" "}
                        <span className={MUTED}>({monthYear(article.date)})</span>{" "}
                        on {article.about}:
                      </div>
                      <GoTo to={article.url}>
                        <span lang={article.lang}>{article.title}</span>
                      </GoTo>
                    </li>
                  ))}
                </ul>
              </Output>
            </TerminalCommand>
          </Terminal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
