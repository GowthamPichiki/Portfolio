import { About } from "./components/About";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { portfolioData } from "./data/portfolioData";
import { useTheme } from "./hooks/useTheme";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProjectDetail } from "./pages/ProjectDetail";
import "./styles/global.css";
import "./styles/themes.css";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const home = (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar name={portfolioData.name} theme={theme} onThemeToggle={toggleTheme} />
      <main id="main">
        <Hero profile={portfolioData.profile} />
        <About about={portfolioData.about} />
        <Skills categories={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
        <Experience entries={portfolioData.experience} />
        <Education entries={portfolioData.education} />
        <Certifications
          certifications={portfolioData.certifications}
          achievements={portfolioData.achievements}
        />
        <Contact contact={portfolioData.contact} />
      </main>
      <Footer name={portfolioData.name} contact={portfolioData.contact} />
    </>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={home} />
        <Route path="/projects/:projectId" element={<ProjectDetail projects={portfolioData.projects} />} />
      </Routes>
    </BrowserRouter>
  );
}
