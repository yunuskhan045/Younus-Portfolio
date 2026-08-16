import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';

const certificationsList = [
  { name: 'MERN Stack Development', issuer: 'Full Stack Credentials' },
  { name: 'Oracle Certification', issuer: 'Oracle Database/Java Foundations' },
  { name: 'Java Core', issuer: 'OOP Fundamentals' },
  { name: 'Python Programming', issuer: 'Scripting & Algorithms' },
  { name: 'Generative AI', issuer: 'AI/LLM Prompting & Application Design' },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Professional certifications and credentials I've earned throughout my developer training.
          </p>
        </div>

        <div className="certifications-grid">
          {certificationsList.map((cert, index) => (
            <motion.div
              key={index}
              className="certification-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              data-hover="true"
            >
              <div className="cert-card-header">
                <div className="cert-icon-container">
                  <Award size={24} className="cert-badge-icon" />
                </div>
                <div className="cert-status-badge">
                  <ShieldCheck size={14} />
                  <span>Verified</span>
                </div>
              </div>
              <div className="cert-card-body">
                <h3 className="cert-title">{cert.name}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
              <div className="cert-card-footer">
                <a href="#contact" className="cert-verify-link">
                  Credential Details <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
