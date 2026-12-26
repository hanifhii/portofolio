import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar, type SectionId } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import type { Language } from './data/portfolio';

const SECTION_IDS: SectionId[] = ['home', 'about', 'projects', 'services', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [language, setLanguage] = useState<Language>('id');
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-neutral-950">
        {/* Ultra-thin scroll progress indicator */}
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="no-print fixed top-0 left-0 right-0 z-[60] h-[2px] bg-neutral-950"
        />

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          language={language}
          onToggleLanguage={setLanguage}
        />

        <main>
          <Hero
            language={language}
            onHireClick={() => handleNavigate('contact')}
            onDownloadCvClick={() => setCvModalOpen(true)}
          />
          <About language={language} />
          <Projects language={language} />
          <Services language={language} />
          <Contact language={language} />
        </main>

        <Footer
          language={language}
          onBackToTop={() => handleNavigate('home')}
        />

        <CvModal
          open={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
          language={language}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
