import { Link, useLocation } from "react-router-dom";
import TerminalCommand from "../components/TerminalCommand";
import Terminal from "../components/Terminal";
import Footer from "../components/Footer";

export default function NotFound() {
  const location = useLocation();
  // Ensure path starts with a / but format it nicely as a relative-looking file
  const displayPath = `.${location.pathname}`;

  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex flex-1 flex-col">
        <section
          id="hero"
          className="relative z-10 flex flex-1 flex-col
          items-center justify-center pt-24 pb-8"
        >
          <Terminal title="Terminal">
            <TerminalCommand command={`cat ${displayPath}`}>
              <div className="text-red-400">
                cat: {displayPath}: No such file or directory
              </div>
            </TerminalCommand>

            <TerminalCommand command="help">
              <div>
                Looking for something? Here are some valid pages:
                <ul className="list-inside space-y-1">
                  <li className="list-dash">
                    <Link
                      to="/"
                      className="text-white hover:text-purple-400 transition-colors"
                    >
                      Home (/)
                    </Link>
                  </li>
                  <li className="list-dash">
                    <Link
                      to="/projects"
                      className="text-white hover:text-purple-400 transition-colors"
                    >
                      Projects (/projects)
                    </Link>
                  </li>
                  <li className="list-dash">
                    <Link
                      to="/plajtime"
                      className="text-white hover:text-purple-400 transition-colors"
                    >
                      PlajTime (/plajtime)
                    </Link>
                  </li>
                  <li className="list-dash">
                    <Link
                      to="/hackathons"
                      className="text-white hover:text-purple-400 transition-colors"
                    >
                      Hackathons (/hackathons)
                    </Link>
                  </li>
                  <li className="list-dash">
                    <Link
                      to="/team"
                      className="text-white hover:text-purple-400 transition-colors"
                    >
                      The Team (/team)
                    </Link>
                  </li>
                </ul>
              </div>
            </TerminalCommand>
          </Terminal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
