import Footer from "../components/Footer";
import TeamMember from "../components/TeamMember";
import { collaborators, otherMembers, team } from "../data/team";

// A full-width box in the style of the member cards: a heading, and the names
// as plain text in centered rows (a name never breaks across two lines).
function NameList({ id, title, names }) {
  return (
    <section
      aria-labelledby={id}
      className="rounded-2xl border border-purple-500/20 bg-gray-900/50 px-6 py-8 text-center backdrop-blur-md sm:px-10 sm:py-10"
    >
      <h2 id={id} className="font-syncopate text-xl text-white sm:text-2xl">
        {title}
      </h2>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-3">
        {names.map((entry) => {
          const { name, affiliation } = typeof entry === "string" ? { name: entry } : entry;
          return (
            <li key={name} className="whitespace-nowrap text-lg text-gray-200">
              {name}
              {affiliation && <span className="text-gray-500"> · {affiliation}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function Team() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex flex-1 flex-col pt-28 pb-16 sm:pt-32">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
          <header className="mb-10 text-center sm:mb-14">
            <h1 className="mb-4 font-syncopate text-4xl text-white sm:text-6xl">
              The Team
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              The people behind the hardware, the code and the crazy ideas.
            </p>
          </header>

          {/* Wrapping rows with the last one centered, for any team size:
              1, 2, 3 and 5 cards per row as the screen grows (gap-6 = 1.5rem). */}
          <ul className="flex flex-wrap justify-center gap-6">
            {team.map((member) => (
              <li
                key={member.name}
                className="w-full sm:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)] xl:w-[calc((100%_-_6rem)/5)]"
              >
                <TeamMember member={member} />
              </li>
            ))}
          </ul>

          <div className="mt-16 flex flex-col gap-6 sm:mt-20">
            <NameList id="other-members" title="Other team members" names={otherMembers} />
            <NameList id="collaborators" title="External collaborators" names={collaborators} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
