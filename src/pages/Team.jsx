import Footer from "../components/Footer";
import TeamMember from "../components/TeamMember";
import { team } from "../data/team";

export default function Team() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex flex-1 flex-col pt-28 pb-16 sm:pt-32">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
          <header className="mb-10 text-center sm:mb-14">
            <h1 className="mb-4 font-syncopate text-4xl text-white sm:text-6xl">
              The Team
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              The people behind the hardware, the code and the crazy ideas.
            </p>
          </header>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member.name}>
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
