import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Terminal, 
  Layers, 
  Palette, 
  Atom, 
  Compass, 
  Server, 
  Cpu, 
  Globe, 
  Database, 
  GitBranch, 
  Laptop 
} from 'lucide-react';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    style={props.style}
    width={props.size || 20}
    height={props.size || 20}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript ES6+', icon: Code2, color: '#f7df1e' },
      { name: 'Java', icon: Terminal, color: '#007396' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', icon: Atom, color: '#61dafb' },
      { name: 'Angular', icon: Compass, color: '#dd0031' },
      { name: 'HTML5', icon: Layers, color: '#e34f26' },
      { name: 'CSS3', icon: Palette, color: '#1572b6' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: Server, color: '#339933' },
      { name: 'Express.js', icon: Cpu, color: '#ffffff' },
      { name: 'RESTful API design', icon: Globe, color: '#6366f1' },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', icon: Database, color: '#47a248' },
      { name: 'MySQL', icon: Database, color: '#00758f' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: GitBranch, color: '#f05032' },
      { name: 'GitHub', icon: Github, color: '#ffffff' },
      { name: 'VS Code', icon: Laptop, color: '#007acc' },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  },
};

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">
      {/* Background decoration grid glow */}
      <div className="skills-mesh-glow" />

      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">
            A breakdown of languages, frameworks, and dev tools that I use to bring ideas to life.
          </p>
        </div>

        <motion.div 
          className="skills-categories-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div 
              key={category.title} 
              className="skills-category-group glass-card"
              variants={cardVariants}
            >
              <h3 className="skills-category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill) => {
                  const IconComponent = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      className="skill-badge-item"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      data-hover="true"
                    >
                      <div 
                        className="skill-icon-wrapper" 
                        style={{ '--hover-color': skill.color }}
                      >
                        <IconComponent className="skill-icon" size={20} />
                      </div>
                      <span className="skill-name">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
