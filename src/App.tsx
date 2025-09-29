import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import { AnimatePresence } from 'framer-motion';

import Layout from './components/Layout';
import Background from './components/three/Background';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [section, setSection] = useState('hero');
  const [prevSection, setPrevSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).offsetHeight;
        const sectionId = section.getAttribute('id') || '';

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          if (sectionId !== section) {
            setPrevSection(section);
            setSection(sectionId);

            // Update section classes
            sections.forEach((s) => {
              const id = s.getAttribute('id');
              if (id === sectionId) {
                s.classList.add('active');
                s.classList.remove('prev', 'next');
              } else if (id === prevSection) {
                s.classList.add('prev');
                s.classList.remove('active', 'next');
              } else {
                s.classList.add('next');
                s.classList.remove('active', 'prev');
              }
            });
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [section, prevSection]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <ThemeProvider>
      <Layout>
        <div className="fixed inset-0 -z-10">
          <Canvas 
            camera={{ position: [0, 0, 5], fov: 75 }}
            dpr={[1, 2]}
          >
            <Suspense fallback={null}>
              <Background section={section} />
            </Suspense>
          </Canvas>
          <Loader />
        </div>
        
        <Navbar />
        
        <main className="relative z-10">
          <AnimatePresence mode="wait">
            <Hero onExplore={() => scrollToSection('projects')} />
            <Projects setSection={() => scrollToSection('skills')} />
            <Skills setSection={() => scrollToSection('about')} />
            <About setSection={() => scrollToSection('contact')} />
            <Contact setSection={() => scrollToSection('hero')} />
          </AnimatePresence>
        </main>
      </Layout>
    </ThemeProvider>
  );
}

export default App;