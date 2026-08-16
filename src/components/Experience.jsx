import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

const experiences = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Sheriyans Coding School',
    duration: 'October 2025 – Present',
    details: [
      'Engineered responsive web applications using HTML, CSS, JavaScript, React.js, Node.js and Express.js.',
      'Implemented third-party API integrations and dynamic state-driven interfaces.',
      'Created React + Vite authentication interface for Team-Sync.'
    ],
  },
  {
    role: 'MERN Stack Intern',
    company: 'Zeetron Networks',
    duration: 'July 2024 – August 2024',
    details: [
      'Contributed to a Hotel Booking Website using the MERN stack.',
      'Worked on listings, hotel details, room information and booking flow.',
      'Focused on component design and layout consistency.'
    ],
  },
  {
    role: 'Core Java Intern',
    company: 'Learn and Build',
    duration: 'August 2023',
    details: [
      'Worked with Java applications using Object-Oriented Programming (OOP) principles.',
      'Applied data structures and algorithms (DSA) to solve algorithmic problems.',
      'Connected applications with relational databases using JDBC.'
    ],
  },
];

const TimelineItem = ({ exp, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`timeline-item ${isEven ? 'left' : 'right'}`}>
      {/* Node Dot marker */}
      <div className="timeline-dot-wrapper">
        <div className="timeline-dot" />
      </div>

      {/* Experience Content Card */}
      <motion.div
        className="timeline-card glass-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        data-hover="true"
      >
        <div className="timeline-card-header">
          <div className="timeline-role-info">
            <h3 className="timeline-role">{exp.role}</h3>
            <span className="timeline-company">{exp.company}</span>
          </div>
          <div className="timeline-duration-badge">
            <Calendar size={14} />
            <span>{exp.duration}</span>
          </div>
        </div>

        <ul className="timeline-details">
          {exp.details.map((detail, idx) => (
            <li key={idx} className="timeline-detail-item">
              <ChevronRight size={16} className="detail-arrow" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  // Animate line scale based on container scroll
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            A timeline of my professional developer journey and internship experience.
          </p>
        </div>

        <div ref={containerRef} className="timeline-container">
          {/* Animated vertical track line */}
          <div className="timeline-track-bg" />
          <motion.div 
            className="timeline-track-fill" 
            style={{ scaleY }}
          />

          <div className="timeline-items">
            {experiences.map((exp, index) => (
              <TimelineItem key={index} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
