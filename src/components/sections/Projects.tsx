import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, Code2, Sparkles, Layers, Cpu, Globe, Database } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';

interface ProjectsProps {
  setSection: (section: string) => void;
}

const Projects = ({ setSection }: ProjectsProps) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const projectVariants = {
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

  const projects = [
    {
      id: 1,
      title: 'Sponsorship Platform',
      description: 'SponsoBoost is an innovative platform designed to simplify and optimize sponsorship management for sports clubs and their partners.',
      longDescription: 'Led the development of a comprehensive sponsorship management platform using .NET Core and Angular. Implemented modern DevOps practices with Docker and Kubernetes for seamless deployment on Google Cloud, ensuring scalability, reliability, and maintainability. Integrated AI-driven tools to optimize development workflows, automate repetitive tasks, and enhance overall platform efficiency. Delivered a secure, high-performance solution that streamlined sponsorship operations and improved engagement for clubs and partners.',
      tags: ['Angular', '.NET Core', 'PostgreSQL', 'Docker', 'Kubernetes', 'Google Cloud'],
      image: 'https://assets.technologyadvice.com/uploads/2023/04/AdobeStock-270236770-scaled.jpeg',
      github: 'https://github.com',
      demo: 'https://example.com',
      icon: Layers,
      color: '#6366f1',
      stats: {
        users: '1K+',
        deployments: '100+',
        uptime: '99.9%'
      }
    },
    {
      id: 4,
      title: 'FANZIUM social media app for football fans Platform',
      description: 'Fanzium is a social media app for football fans, combining live scores, match updates, predictions, and fan communities where users can share content, interact, and win rewards.',
      longDescription: 'Developed a full-featured sports platform with a Flutter mobile application and a robust .NET Core backend. Engineered real-time match updates using WebSockets, delivering live scores, statistics, and dynamic UI components for an engaging user experience. Integrated push notifications to provide instant updates on matches and events. Optimized the platform for scalability, performance, and cross-device responsiveness, creating an immersive and reliable experience for sports fans.',
      tags: ['Angular', '.NET Core', 'PostgreSQL', 'Docker', 'Kubernetes', 'Google Cloud'],
      image: 'https://scontent.frak2-1.fna.fbcdn.net/v/t39.30808-6/463418860_447399645125265_6319655244058946538_n.png?_nc_cat=103&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeGqg2-shLsiy82bw8PNZscHUyZfn65OQflTJl-frk5B-ZjCqOsZ753cosIHJ06GPDpLIRwnckrSdwXjexgHoeoB&_nc_ohc=JDHbjfLhGeAQ7kNvwFEUT3l&_nc_oc=AdnjHEQXZ-RSwMus-wQxH43SBl2xpyH-NAlUqpRPAxG5etTX91XjU-S4rcV4FcHtWt4&_nc_zt=23&_nc_ht=scontent.frak2-1.fna&_nc_gid=UzMePq-Dkyb76Ol72Ac8iw&oh=00_AfZdGBWsuaAs8Y7ZgF-TRh0XbFcdcM1KwH_H3VKU28EnqQ&oe=68E0232B',
      github: 'https://github.com',
      demo: 'https://example.com',
      icon: Layers,
      color: '#6366f1',
      stats: {
        users: '1K+',
        deployments: '100+',
        uptime: '99.9%'
      }
    },
    {
      id: 2,
      title: 'FAN4ALL Sports Platform',
      description: "Fan4All is a sports-fan platform and app that gives fans news, live updates, and exclusive experiences with clubs and players",
      longDescription: 'Developed a comprehensive sports platform featuring a Flutter mobile application with a robust .NET Core backend. Engineered real-time match updates using WebSockets, delivering live scores, statistics, and interactive content with minimal latency. Designed dynamic, modular widgets for a highly engaging and personalized user experience. Integrated push notifications to keep users instantly informed of match events and news. Built a seamless e-commerce system for sports event ticketing, including secure payment processing and order management, ensuring a smooth end-to-end experience for fans. Optimized the platform for performance, scalability, and responsiveness across devices.',
      tags: ['Angular','Flutter', '.NET Core', 'WebSockets', 'PostgreSQL', 'MVP Architecture'],
      image: 'https://www.africatopsports.com/wp-content/uploads/2022/10/fan4famm-scaled-2.jpg',
      github: 'https://github.com',
      demo: 'https://example.com',
      icon: Globe,
      color: '#0ea5e9',
      stats: {
        matches: '1K+',
        users: '10K+',
        transactions: '5K+'
      }
    },
    
    {
      id: 3,
      title: 'MRE Professional Network',
      description: 'Web platform connecting Moroccan professionals abroad with institutional framework restructuring.',
      longDescription: 'Developed a cutting-edge web application using Angular and .NET Core to seamlessly connect Moroccan professionals across the globe. Engineered advanced features for automated LinkedIn campaign creation, enabling targeted outreach and engagement at scale. Implemented robust data scraping and enrichment pipelines to build a dynamic, high-quality professional database, leveraging real-time data processing and advanced validation techniques. Optimized application performance and scalability to handle large volumes of professional profiles while ensuring a secure, intuitive, and responsive user experience.',
      tags: ['Angular', '.NET Core', 'Python', 'PostgreSQL', 'LinkedIn API'],
      image: 'https://www.supmaroc.com/wp-content/uploads/2020/04/logo-maroc.jpg.webp',
      github: 'https://github.com',
      demo: 'https://example.com',
      icon: Database,
      color: '#2dd4bf',
      stats: {
        professionals: '5K+',
        countries: '20+',
        connections: '10K+'
      }
    },
  ];

  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="section"
      id="projects"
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
            {t('projects.title')}
          </span>
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          {t('projects.subtitle')}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              custom={index}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={projectVariants}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`glass-panel p-6 cursor-pointer group transition-all duration-300 ${
                selectedProject.id === project.id 
                  ? 'border-primary/30 scale-[1.02] shadow-lg shadow-primary/10' 
                  : 'hover:border-primary/20 hover:scale-[1.01]'
              }`}
              style={{
                background: selectedProject.id === project.id 
                  ? `linear-gradient(120deg, ${project.color}10, transparent)`
                  : undefined
              }}
            >
              <div className="flex gap-4">
                <motion.div 
                  className={`p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 ${
                    selectedProject.id === project.id ? 'text-primary' : 'text-foreground/70'
                  }`}
                  animate={{
                    scale: selectedProject.id === project.id ? [1, 1.1, 1] : 1
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <project.icon className="w-6 h-6" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    {project.title}
                    {selectedProject.id === project.id && (
                      <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                    )}
                  </h3>
                  <p className="text-sm text-foreground/70">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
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
          <div className="glass-panel overflow-hidden">
            <div className="relative h-64">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
            
            <div className="p-8 relative">
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
                  <div className="flex gap-3">
                    <motion.a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-foreground/10 text-foreground/70 hover:text-primary hover:bg-primary/10 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Github className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-foreground/10 text-foreground/70 hover:text-primary hover:bg-primary/10 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                  </div>
                </div>

                <p className="text-foreground/70">{selectedProject.longDescription}</p>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-foreground/10">
                  {Object.entries(selectedProject.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold text-primary">{value}</div>
                      <div className="text-sm text-foreground/60 capitalize">{t(`projects.stats.${key}`)}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="mt-16 text-center"
      >
        <motion.button
          onClick={() => setSection('skills')}
          className="inline-flex items-center text-foreground/70 hover:text-primary transition-colors"
          whileHover={{ x: 5 }}
        >
          {t('projects.viewSkills')} <ArrowRight className="ml-2 h-5 w-5" />
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default Projects;