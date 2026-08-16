import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Academic credentials and background.
          </p>
        </div>

        <motion.div
          className="education-card-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card education-card" data-hover="true">
            {/* Visual background pattern glow */}
            <div className="edu-card-glow" />

            <div className="edu-layout">
              {/* Icon / Illustration Side */}
              <div className="edu-icon-side">
                <div className="edu-icon-bg">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                  >
                    <GraduationCap size={48} className="edu-main-icon" />
                  </motion.div>
                </div>
                <div className="edu-academic-label">Academic Profile</div>
              </div>

              {/* Text Info Side */}
              <div className="edu-info-side">
                <span className="badge badge-accent edu-badge">Computer Science Engineering</span>
                <h3 className="edu-degree">Bachelor of Technology (B.Tech)</h3>
                <h4 className="edu-institution">Global Institute of Technology</h4>
                
                <div className="edu-meta-grid">
                  <div className="edu-meta-item">
                    <Calendar size={16} />
                    <span>October 2022 – May 2026</span>
                  </div>
                  <div className="edu-meta-item">
                    <MapPin size={16} />
                    <span>Jaipur, Rajasthan, India</span>
                  </div>
                </div>

                <div className="edu-gpa-container">
                  <div className="edu-gpa-label">
                    <Award size={18} />
                    <span>Cumulative Grade Point Average (CGPA)</span>
                  </div>
                  <div className="edu-gpa-bar-wrapper">
                    <div className="edu-gpa-info">
                      <strong className="edu-gpa-value">8.0</strong>
                      <span className="edu-gpa-total">/ 10.0</span>
                    </div>
                    <div className="edu-gpa-progress-track">
                      <motion.div
                        className="edu-gpa-progress-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: '80%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
