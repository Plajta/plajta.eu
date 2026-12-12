import Footer from "../components/Footer";
import TeamMember from "../components/TeamMember";
import { team } from "../data/team";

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
        </div>
      </main>
      <Footer />
    </div>
  );
}
