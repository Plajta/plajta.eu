import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LogoMonochrome from "../assets/logo_monochrome";
import PageContainer from "./PageContainer";
import "@fontsource/syncopate/700.css";

const PAGES = [
  { to: "/plajtime", label: "PlajTime" },
  { to: "/hackathons", label: "Hackathons" },
  { to: "/team", label: "The Team" },
];

function Logo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex items-center-safe select-none text-white hover:text-purple-400 transition-colors"
    >
      <LogoMonochrome className="h-10 w-10 shrink-0 sm:h-12 sm:w-12" />
      <div className="font-syncopate text-xl sm:text-2xl pt-2">Plajta</div>
    </Link>
  );
}

function NavItem({ to, onClick, className = "", children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`text-white hover:text-purple-400 transition-colors font-bold ${className}`}
    >
      {children}
    </Link>
  );
}

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const navRef = useRef(null);
  const buttonRef = useRef(null);
  const closeMenu = () => setMenuOpen(false);

  // While the phone menu is open, Escape or a tap outside the nav closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (e) => {
      if (!navRef.current?.contains(e.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex flex-row justify-center bg-black/80 backdrop-blur-md border-b border-purple-500/20"
    >
      <PageContainer>
        <div className="flex justify-between items-center gap-4 w-full">
          <Logo onClick={closeMenu} />
          {/* On phones the links don't fit next to the logo: they go in a menu. */}
          <div className="hidden items-center gap-8 sm:flex">
            {PAGES.map(({ to, label }) => (
              <NavItem key={to} to={to} className="text-lg pt-1">
                {label}
              </NavItem>
            ))}
          </div>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label="Menu"
            className="rounded-lg p-1.5 text-white transition-colors hover:text-purple-400 focus-visible:outline-2 focus-visible:outline-purple-400 sm:hidden"
          >
            {menuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>
      </PageContainer>

      <div
        id={menuId}
        hidden={!menuOpen}
        className="absolute top-full right-0 left-0 border-b border-purple-500/20 bg-black sm:hidden"
      >
        {/* px-10 lines the links up with the logo (PageContainer mx-5 + px-5) */}
        <ul className="flex flex-col px-10 py-2">
          {PAGES.map(({ to, label }) => (
            <li key={to}>
              <NavItem to={to} onClick={closeMenu} className="block py-3 text-lg">
                {label}
              </NavItem>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
