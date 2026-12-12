import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import PlajTime from "./pages/PlajTime";
import Hackathons from "./pages/Hackathons";
import Team from "./pages/Team";
import NotFound from "./pages/NotFound";

// Every page scrolls the whole document, which would otherwise keep its
// scroll position when switching pages. "instant" skips the smooth-scroll
// animation set in index.css.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/plajtime" element={<PlajTime />} />
        <Route path="/hackathons" element={<Hackathons />} />
        <Route path="/team" element={<Team />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
