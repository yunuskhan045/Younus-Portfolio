import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const StatCard = ({ title, value, suffix, description }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    // Check if value is a numeric value to count up
    const targetValue = parseFloat(value);
    if (isNaN(targetValue)) {
      setCount(value);
      return;
    }

    let start = 0;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    const updateCount = (timestamp) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const currentVal = start + easedProgress * (targetValue - start);

      if (value % 1 === 0) {
        setCount(Math.floor(currentVal));
      } else {
        setCount(currentVal.toFixed(1));
      }

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, value]);

  return (
    <div ref={ref} className="glass-card stat-card" data-hover="true">
      <div className="stat-number">
        {count}
        {suffix && <span className="stat-suffix">{suffix}</span>}
      </div>
      <div className="stat-title">{title}</div>
      <p className="stat-desc">{description}</p>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A developer who loves crafting highly responsive interfaces and writing clean backend APIs.
          </p>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-info-panel glass-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="about-subtitle">Full-Stack Developer</h3>
            <p className="about-text">
              I am a full-stack developer specializing in the MERN stack (**MongoDB, Express.js, React.js, Node.js**), with hands-on experience building responsive web applications and RESTful APIs.
            </p>
            <p className="about-text">
              My approach focuses on writing modular, readable, and highly maintainable code. I enjoy bridging the gap between elegant user interfaces and robust server architectures to deliver fast, reliable web solutions.
            </p>
            <div className="about-focus-tags">
              <span className="badge badge-accent">React.js</span>
              <span className="badge badge-accent">Node.js</span>
              <span className="badge badge-accent">Express.js</span>
              <span className="badge badge-accent">MongoDB</span>
              <span className="badge badge-accent">JavaScript (ES6+)</span>
              <span className="badge badge-accent">REST APIs</span>
              <span className="badge badge-accent">Responsive UI</span>
            </div>
          </motion.div>

          <motion.div
            className="about-stats-panel"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="stats-grid">
              <StatCard
                value="3"
                suffix="+"
                title="Internship Experiences"
                description="Practical industry training across various full-stack domains."
              />
              <StatCard
                value="MERN"
                suffix=""
                title="Primary Stack"
                description="Expertise in MongoDB, Express, React, and Node.js."
              />
              <StatCard
                value="8.0"
                suffix="/10"
                title="B.Tech CGPA"
                description="Academics focused in Computer Science & Engineering."
              />
              <StatCard
                value="REST"
                suffix=" APIs"
                title="Backend Experience"
                description="Designing server endpoints and database schemas."
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
