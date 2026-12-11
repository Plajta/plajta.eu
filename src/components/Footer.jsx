import LogoGithub from "../assets/logo_github";
import LogoLinkedin from "../assets/logo_linkedin";
import PageContainer from "./PageContainer";

function ExternalLink({ href, children, ...props }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-white hover:text-purple-400 transition-colors"
      {...props}
    >
      {children}
    </a>
  );
}

export default function Footer({ className = "" }) {
  return (
    <footer
      className={`flex flex-row justify-center bg-black border-t border-purple-500/20 ${className}`}
    >
      <PageContainer>
        <div className="flex flex-col-reverse items-center gap-4 w-full sm:flex-row sm:justify-between">
          <div className="text-gray-400 text-center sm:text-left">
            <p className="text-sm">© {new Date().getFullYear()} Plajta</p>
            <p className="text-sm">
              Built with{" "}
              <ExternalLink href="https://react.dev">React</ExternalLink>,{" "}
              <ExternalLink href="https://vite.dev">Vite</ExternalLink> and{" "}
              <ExternalLink href="https://tailwindcss.com">
                Tailwind CSS
              </ExternalLink>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <ExternalLink href="https://github.com/Plajta" aria-label="GitHub">
              <LogoGithub className="w-6 h-6" />
            </ExternalLink>
            <ExternalLink
              href="https://www.linkedin.com/company/plajta"
              aria-label="LinkedIn"
            >
              <LogoLinkedin className="w-6 h-6" />
            </ExternalLink>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
