import { MotionConfig } from 'framer-motion';
import { BackgroundAmbience } from './components/BackgroundAmbience';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Leadership } from './components/Leadership';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <BackgroundAmbience />
      <Navbar />
      <main id="main" className="main" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Leadership />
        <Education />
        <Certifications />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </MotionConfig>
  );
}

export default App;
