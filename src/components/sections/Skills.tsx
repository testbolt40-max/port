import { useState, useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate, useMotionValueEvent } from 'framer-motion';
import { ArrowRight, Code2, Database, Globe, Cpu, Cloud, Terminal, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';

interface SkillsProps {
  setSection: (section: string) => void;
}

interface Skill {
  name: string;
  level: number;
  description: string;
  icon: typeof Code2;
  category: string;
  keywords: string[];
  color: string;
}

const Skills = ({ setSection }: SkillsProps) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [hoveredKeyword, setHoveredKeyword] = useState<string | null>(null);
  const [displayedProgress, setDisplayedProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const skills: Skill[] = [
    {
      name: 'Frontend Development',
      level: 95,
      description: t('skills.frontend'),
      icon: Globe,
      category: 'Development',
      keywords: ['React', 'TypeScript', 'Next.js', 'Three.js', 'CSS/SCSS'],
      color: '#6366f1',
    },
    {
      name: 'Backend Development',
      level: 90,
      description: t('skills.backend'),
      icon: Database,
      category: 'Development',
      keywords: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB'],
      color: '#0ea5e9',
    },
    {
      name: 'System Architecture',
      level: 85,
      description: t('skills.architecture'),
      icon: Cpu,
      category: 'Architecture',
      keywords: ['Microservices', 'API Design', 'System Design', 'Performance'],
      color: '#2dd4bf',
    },
    {
      name: 'Cloud Services',
      level: 80,
      description: t('skills.cloud'),
      icon: Cloud,
      category: 'Infrastructure',
      keywords: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'DevOps'],
      color: '#8b5cf6',
    },
    {
      name: 'Software Engineering',
      level: 90,
      description: t('skills.software'),
      icon: Code2,
      category: 'Development',
      keywords: ['Design Patterns', 'Testing', 'Git', 'Agile', 'Code Review'],
      color: '#ec4899',
    },
    {
      name: 'Tools & Technologies',
      level: 85,
      description: t('skills.tools'),
      icon: Terminal,
      category: 'Tools',
      keywords: ['VS Code', 'Git', 'Docker', 'Terminal', 'DevTools'],
      color: '#f59e0b',
    },
  ];

  useEffect(() => {
    if (isInView && !selectedSkill) {
      setSelectedSkill(skills[0]);
    }
  }, [isInView]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
  };

  const skillVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  const keywordVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeOut"
      }
    })
  };

  const progressCount = useMotionValue(0);
  const roundedProgress = useTransform(progressCount, Math.round);

  useMotionValueEvent(roundedProgress, "change", (latest) => {
    setDisplayedProgress(latest);
  });

  useEffect(() => {
    if (selectedSkill) {
      const controls = animate(progressCount, selectedSkill.level, {
        duration: 1.5,
        ease: "easeOut"
      });
      return controls.stop;
    }
  }, [selectedSkill]);

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="section"
      id="skills"
      ref={containerRef}
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            {t('skills.title')}
          </span>
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          {t('skills.subtitle')}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              custom={index}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={skillVariants}
              onClick={() => setSelectedSkill(skill)}
              onMouseMove={handleMouseMove}
              className={`glass-panel p-6 cursor-pointer group ${
                selectedSkill?.name === skill.name 
                  ? 'border-primary/30 scale-[1.02] shadow-lg shadow-primary/10' 
                  : 'hover:border-primary/20 hover:scale-[1.01]'
              }`}
              style={{
                background: selectedSkill?.name === skill.name 
                  ? `linear-gradient(120deg, ${skill.color}10, transparent)`
                  : undefined
              }}
            >
              <div className="flex items-center gap-4">
                <motion.div 
                  className={`p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 ${
                    selectedSkill?.name === skill.name ? 'text-primary' : 'text-foreground/70'
                  }`}
                  animate={{
                    scale: selectedSkill?.name === skill.name ? [1, 1.1, 1] : 1
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <skill.icon className="w-6 h-6" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
                    {skill.name}
                    {selectedSkill?.name === skill.name && (
                      <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                    )}
                  </h3>
                  <div className="h-2 bg-foreground/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color}90)`
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="lg:sticky lg:top-24"
        >
          {selectedSkill && (
            <div className="glass-panel p-8 space-y-6 overflow-hidden relative">
              <motion.div
                className="absolute inset-0 opacity-30"
                style={{
                  background: `radial-gradient(circle at ${mouseX}px ${mouseY}px, ${selectedSkill.color}30 0%, transparent 50%)`
                }}
              />
              
              <div className="flex items-center gap-4 mb-6">
                <motion.div 
                  className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <selectedSkill.icon className="w-8 h-8" />
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold">{selectedSkill.name}</h3>
                  <p className="text-foreground/70">{selectedSkill.description}</p>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">{t('skills.keyTech')}</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedSkill.keywords.map((keyword, index) => (
                    <motion.span
                      key={keyword}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      variants={keywordVariants}
                      onHoverStart={() => setHoveredKeyword(keyword)}
                      onHoverEnd={() => setHoveredKeyword(null)}
                      className="relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
                      style={{
                        background: hoveredKeyword === keyword 
                          ? `linear-gradient(90deg, ${selectedSkill.color}, ${selectedSkill.color}90)`
                          : theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                        color: hoveredKeyword === keyword ? '#fff' : undefined
                      }}
                    >
                      {keyword}
                      {hoveredKeyword === keyword && (
                        <motion.div
                          className="absolute inset-0 -z-10 rounded-full opacity-20"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.2, 0.3, 0.2],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                          style={{
                            background: selectedSkill.color
                          }}
                        />
                      )}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-foreground/10">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-foreground/60">{t('skills.proficiency')}</span>
                    <div 
                      className="text-3xl font-bold"
                      style={{
                        background: `linear-gradient(90deg, ${selectedSkill.color}, ${selectedSkill.color}90)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {displayedProgress}%
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-foreground/60">{t('skills.category')}</span>
                    <div className="font-medium text-foreground/80">{selectedSkill.category}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="mt-16 text-center"
      >
        <motion.button
          onClick={() => setSection('about')}
          className="inline-flex items-center text-foreground/70 hover:text-primary transition-colors"
          whileHover={{ x: 5 }}
        >
          {t('skills.learnMore')} <ArrowRight className="ml-2 h-5 w-5" />
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default Skills;