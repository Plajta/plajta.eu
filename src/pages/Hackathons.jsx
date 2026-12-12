import Footer from "../components/Footer";
import HackathonStats from "../components/HackathonStats";
import HackathonYear from "../components/HackathonYear";
import { hackathons } from "../data/hackathons";

// Newest year first; inside a year, the order of the data file.
const years = [...new Set(hackathons.map((hackathon) => hackathon.year))].sort(
  (a, b) => b - a,
);

export default function Hackathons() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex flex-1 flex-col pt-28 pb-16 sm:pt-32">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">
          <header className="mb-10 text-center sm:mb-14">
            <h1 className="mb-4 font-syncopate text-4xl text-white sm:text-6xl">
              Hackathons
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              Crazy ideas, built in 48 hours or less.
            </p>
          </header>

          <HackathonStats hackathons={hackathons} />

          <div className="mt-12 flex flex-col sm:mt-16">
            {years.map((year, i) => (
              <HackathonYear
                key={year}
                year={year}
                hackathons={hackathons.filter(
                  (hackathon) => hackathon.year === year,
                )}
                defaultOpen={i === 0}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
