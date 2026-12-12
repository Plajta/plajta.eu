import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex flex-1 flex-col pt-28 pb-16 sm:pt-32">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
          <header className="mb-10 text-center sm:mb-14">
            <h1 className="mb-4 font-syncopate text-4xl text-white sm:text-6xl">
              Projects
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              Open-source hardware and software we design, build and share.
            </p>
          </header>

          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.name}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
