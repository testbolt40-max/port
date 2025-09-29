import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Github, Rocket, Sparkles, Code2, Globe, Database, Server } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';

interface HeroProps {
  onExplore: () => void;
}

const Hero = ({ onExplore }: HeroProps) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onExplore();
  };

  return (
    <motion.section 
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="section"
      id="hero"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
          style={{
            background: `radial-gradient(circle, ${theme === 'dark' ? '#6366f120' : '#0ea5e920'} 0%, transparent 70%)`,
            filter: 'blur(40px)',
            y
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
          style={{
            background: `radial-gradient(circle, ${theme === 'dark' ? '#2dd4bf20' : '#8b5cf620'} 0%, transparent 70%)`,
            filter: 'blur(60px)',
            y: useTransform(scrollYProgress, [0, 1], ["0%", "-50%"])
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          style={{ opacity }}
          className="flex flex-col items-center justify-center min-h-screen text-center"
        >
          {/* Floating Icons */}
          <div className="relative w-full max-w-lg mx-auto mb-8">
            <motion.div
              animate={{
                y: [-10, 10, -10],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -left-4 top-0"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border border-primary/20">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
            </motion.div>
            
            <motion.div
              animate={{
                y: [10, -10, 10],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute -right-4 top-8"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-secondary/10 to-accent/10 backdrop-blur-sm border border-secondary/20">
                <Database className="w-6 h-6 text-secondary" />
              </div>
            </motion.div>
            
            <motion.div
              animate={{
                y: [-5, 5, -5],
                x: [5, -5, 5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute left-1/2 -translate-x-1/2 -top-4"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-accent/10 to-primary/10 backdrop-blur-sm border border-accent/20">
                <Server className="w-6 h-6 text-accent" />
              </div>
            </motion.div>
          </div>

          {/* Title */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative mb-6"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -inset-x-20 -inset-y-10 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 rounded-full blur-3xl"
            />
            <h1 className="relative text-6xl md:text-7xl font-bold mb-4 tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                Mohammed M'Hamedi
              </span>
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xl md:text-2xl text-foreground/80">
              <span>{t('hero.title')}</span>
              <span className="text-primary">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </span>
              <span>{t('hero.subtitle')}</span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-3xl mx-auto mb-12 space-y-4"
          >
            <p className="text-lg md:text-xl text-foreground/70">
              {t('hero.description.lead')}
            </p>
            <p className="text-md md:text-lg text-foreground/60">
              {t('hero.description.sub')}
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          >
            <motion.a
              href="#projects"
              onClick={handleScroll}
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Rocket className="mr-2 h-5 w-5" />
              {t('hero.cta.projects')}
            </motion.a>
            
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="mr-2 h-5 w-5" />
              {t('hero.cta.github')}
            </motion.a>
          </motion.div>
          
          {/* Tech Stack */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {['.NET Core', 'Angular', 'Flutter', 'Docker', 'Kubernetes', 'PostgreSQL'].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.3 }}
                className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-16 left-1/2 transform -translate-x-1/2"
          >
            <motion.a
              href="#projects"
              onClick={handleScroll}
              className="flex flex-col items-center text-foreground/60 hover:text-primary transition-colors"
              animate={{ y: [0, 10, 0] }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut" 
              }}
            >
              <span className="text-sm mb-2">{t('hero.cta.explore')}</span>
              <ArrowDown className="h-6 w-6" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;