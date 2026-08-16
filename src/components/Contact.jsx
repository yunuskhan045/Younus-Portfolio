import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';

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

const Linkedin = (props) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle | submitting | success | error

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitStatus('submitting');
    
    // Simulate API request
    setTimeout(() => {
      // Mock success response
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Let's Build Something Great Together</h2>
          <p className="section-subtitle">
            I'm open to opportunities, collaborations, and interesting projects. Reach out via the form or social channels.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* Info Side */}
          <motion.div
            className="contact-info-panel glass-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="contact-card-title">Contact Information</h3>
            <p className="contact-desc-text">
              Feel free to call, email, or connect via professional networks. I will get back to you as soon as possible.
            </p>

            <div className="contact-details-list">
              <a href="mailto:younuskhan.tech26@gmail.com" className="contact-item-link brand-email" data-hover="true">
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">younuskhan.tech26@gmail.com</span>
                </div>
              </a>

              <a href="tel:+916367918683" className="contact-item-link brand-phone" data-hover="true">
                <div className="contact-icon-box">
                  <Phone size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+91 6367918683</span>
                </div>
              </a>

              <a 
                href="https://linkedin.com/in/younus-khan-613594400" 
                target="_blank" 
                rel="noreferrer" 
                className="contact-item-link brand-linkedin" 
                data-hover="true"
              >
                <div className="contact-icon-box">
                  <Linkedin size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">linkedin.com/in/younus-khan-613594400</span>
                </div>
              </a>

              <a 
                href="https://github.com/yunuskhan045" 
                target="_blank" 
                rel="noreferrer" 
                className="contact-item-link brand-github" 
                data-hover="true"
              >
                <div className="contact-icon-box">
                  <Github size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">github.com/yunuskhan045</span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            className="contact-form-panel glass-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitStatus === 'success' ? (
              <motion.div 
                className="form-success-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle2 size={56} className="success-checkmark" />
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out. I'll get back to you shortly.</p>
                <button 
                  className="btn btn-primary" 
                  onClick={() => setSubmitStatus('idle')}
                  data-hover="true"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="contact-form-body">
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className={`form-input ${errors.name ? 'input-error' : ''}`}
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={submitStatus === 'submitting'}
                    />
                    {errors.name && (
                      <span className="error-message">
                        <AlertCircle size={12} /> {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`form-input ${errors.email ? 'input-error' : ''}`}
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={submitStatus === 'submitting'}
                    />
                    {errors.email && (
                      <span className="error-message">
                        <AlertCircle size={12} /> {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className={`form-input ${errors.subject ? 'input-error' : ''}`}
                    placeholder="Project Inquiry / Job Opening"
                    value={formData.subject}
                    onChange={handleInputChange}
                    disabled={submitStatus === 'submitting'}
                  />
                  {errors.subject && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className={`form-input ${errors.message ? 'input-error' : ''}`}
                    placeholder="Describe your project or role details here..."
                    value={formData.message}
                    onChange={handleInputChange}
                    disabled={submitStatus === 'submitting'}
                  />
                  {errors.message && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  disabled={submitStatus === 'submitting'}
                  data-hover="true"
                >
                  {submitStatus === 'submitting' ? (
                    <>Sending Message...</>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
