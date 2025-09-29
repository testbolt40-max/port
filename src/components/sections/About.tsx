import { motion } from 'framer-motion';
import { ArrowRight, Award, Calendar, Briefcase, Book, Code2, Globe, Database } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface AboutProps {
  setSection: (section: string) => void;
}

const About = ({ setSection }: AboutProps) => {
  const { t } = useTranslation();

  const experiences = [
    {
      title: 'Lead Developer',
      company: 'FANZIUM',
      period: 'July 2024 - Present',
      description: 'Leading development team for sponsorship management platform. Implementing DevOps practices, mentoring developers, and architecting scalable solutions using .NET Core and Angular.',
      icon: Briefcase,
    },
    {
      title: 'Full Stack Developer',
      company: 'Is Technologies',
      period: 'December 2023 - February 2025',
      description: 'Developed web application for MRE professional network using .NET Core and Angular. Implemented automated LinkedIn data enrichment using Python.',
      icon: Code2,
    },
    {
      title: 'Full Stack Developer',
      company: 'FAN4ALL',
      period: 'February 2022 - December 2023',
      description: 'Built sports platform with Flutter mobile app and .NET Core backend. Implemented real-time features, e-commerce functionality, and optimized core performance.',
      icon: Globe,
    },
    {
      title: 'Freelance Developer',
      company: 'Self-employed',
      period: 'January 2022 - December 2023',
      description: 'Developed multiple web applications including real estate management and freelance marketplace platforms using Laravel, Angular, and PostgreSQL.',
      icon: Database,
    },
  ];

  const education = [
    {
      degree: 'Continuous Professional Development',
      institution: 'Various Technical Certifications',
      period: '2022 - Present',
      icon: Book,
    },
    {
      degree: 'Software Engineering',
      institution: 'Technical Education',
      period: '2018 - 2022',
      icon: Book,
    },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="section"
      id="about"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            {t('about.title')}
          </span>
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          {t('about.subtitle')}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <Award className="mr-2 text-primary" /> {t('about.title')}
          </h3>
          
          <div className="glass-panel p-6 space-y-4">
            <p className="text-foreground/80">{t('about.story.p1')}</p>
            <p className="text-foreground/80">{t('about.story.p2')}</p>
            <p className="text-foreground/80">{t('about.story.p3')}</p>
            <div className="mt-6 space-y-3">
              <h4 className="font-semibold text-primary">{t('about.competencies.title')}:</h4>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                {t('about.competencies.list', { returnObjects: true }).map((competency: string, index: number) => (
                  <li key={index}>{competency}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <Calendar className="mr-2 text-primary" /> Experience & Education
          </h3>
          
          <div className="glass-panel p-6">
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
                  className="flex gap-4"
                >
                  <div className="mt-1">
                    <exp.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">{exp.title}</h4>
                    <p className="text-foreground/70 text-sm">{exp.company} | {exp.period}</p>
                    <p className="text-foreground/80 text-sm mt-1">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
              
              <div className="border-t border-foreground/10 my-4"></div>
              
              {education.map((edu, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
                  className="flex gap-4"
                >
                  <div className="mt-1">
                    <edu.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">{edu.degree}</h4>
                    <p className="text-foreground/70 text-sm">{edu.institution} | {edu.period}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="mt-16 text-center"
      >
        <motion.button
          onClick={() => setSection('contact')}
          className="inline-flex items-center text-foreground/70 hover:text-primary transition-colors"
          whileHover={{ x: 5 }}
        >
          {t('about.getInTouch')} <ArrowRight className="ml-2 h-5 w-5" />
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default About;