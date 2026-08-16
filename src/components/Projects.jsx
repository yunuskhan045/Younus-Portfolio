import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Monitor, ShoppingBag, CheckCircle2, ChevronRight } from 'lucide-react';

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

const Projects = () => {
  // Mock states for macOS Portfolio website mockup
  const [macWindowOpen, setMacWindowOpen] = useState(true);
  const [macWindowMinimized, setMacWindowMinimized] = useState(false);
  const [activeMacTab, setActiveMacTab] = useState('skills');

  // Mock states for DAWAT Restaurant website mockup
  const [cartCount, setCartCount] = useState(0);
  const [orderStep, setOrderStep] = useState(0); // 0: Browse, 1: Ordered, 2: Preparing, 3: Delivered
  const [selectedFood, setSelectedFood] = useState(null);

  const incrementCart = (foodName) => {
    setSelectedFood(foodName);
    setCartCount(prev => prev + 1);
    if (orderStep === 0) {
      setOrderStep(1);
    }
  };

  const advanceOrderStep = () => {
    setOrderStep(prev => (prev < 3 ? prev + 1 : 0));
    if (orderStep === 3) {
      setCartCount(0);
      setSelectedFood(null);
    }
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A showcase of some full-stack applications I've developed, featuring interactive preview frameworks.
          </p>
        </div>

        <div className="projects-grid">
          
          {/* Project 1 - macOS Portfolio */}
          <motion.div
            className="project-card glass-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <div className="project-layout">
              {/* Interactive Mockup Container */}
              <div className="project-preview-side">
                <div className="macos-desktop">
                  <div className="macos-menu-bar">
                    <span className="macos-apple-logo"></span>
                    <span className="macos-menu-item">Finder</span>
                    <span className="macos-menu-item">File</span>
                    <span className="macos-menu-item">View</span>
                    <span className="macos-menu-time">9:41 AM</span>
                  </div>

                  {macWindowOpen && !macWindowMinimized && (
                    <motion.div
                      className="macos-window"
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="macos-window-header">
                        <div className="macos-window-buttons">
                          <button
                            className="macos-btn close"
                            onClick={() => setMacWindowOpen(false)}
                          />
                          <button
                            className="macos-btn minimize"
                            onClick={() => setMacWindowMinimized(true)}
                          />
                          <button className="macos-btn expand" />
                        </div>
                        <span className="macos-window-title">Younus_Portfolio.sh</span>
                      </div>
                      
                      <div className="macos-window-body">
                        <div className="macos-sidebar">
                          <button 
                            className={`macos-sidebar-item ${activeMacTab === 'skills' ? 'active' : ''}`}
                            onClick={() => setActiveMacTab('skills')}
                          >
                            💻 Skills
                          </button>
                          <button 
                            className={`macos-sidebar-item ${activeMacTab === 'projects' ? 'active' : ''}`}
                            onClick={() => setActiveMacTab('projects')}
                          >
                            📁 Projects
                          </button>
                        </div>
                        <div className="macos-content">
                          {activeMacTab === 'skills' && (
                            <div className="macos-tab-content">
                              <h4>System Profile:</h4>
                              <p className="console-line">&gt; Loading MERN Stack Profile...</p>
                              <div className="console-badges">
                                <span className="mini-badge">React</span>
                                <span className="mini-badge">Node.js</span>
                                <span className="mini-badge">Express</span>
                                <span className="mini-badge">MongoDB</span>
                              </div>
                            </div>
                          )}
                          {activeMacTab === 'projects' && (
                            <div className="macos-tab-content">
                              <h4>Projects Directory:</h4>
                              <ul className="console-list">
                                <li>📁 macOS-Portfolio</li>
                                <li>📁 DAWAT-Restaurant</li>
                                <li>📁 Hotel-Booking-App</li>
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {!macWindowOpen && (
                    <div className="macos-desktop-placeholder">
                      <button 
                        className="macos-desktop-icon" 
                        onClick={() => setMacWindowOpen(true)}
                      >
                        <div className="folder-icon">📁</div>
                        <span>Open Portfolio</span>
                      </button>
                    </div>
                  )}

                  {macWindowMinimized && (
                    <div className="macos-desktop-placeholder">
                      <button 
                        className="macos-desktop-icon" 
                        onClick={() => setMacWindowMinimized(false)}
                      >
                        <div className="folder-icon">🗔</div>
                        <span>Restore Terminal</span>
                      </button>
                    </div>
                  )}

                  {/* macOS Dock */}
                  <div className="macos-dock">
                    <button 
                      className={`macos-dock-item ${macWindowOpen ? 'active' : ''}`}
                      onClick={() => {
                        setMacWindowOpen(true);
                        setMacWindowMinimized(false);
                      }}
                    >
                      📟
                    </button>
                    <span className="macos-dock-separator" />
                    <button className="macos-dock-item" onClick={() => setActiveMacTab('skills')}>💻</button>
                    <button className="macos-dock-item" onClick={() => setActiveMacTab('projects')}>📂</button>
                  </div>
                </div>
              </div>

              {/* Info Details Panel */}
              <div className="project-info-side">
                <div className="project-header-badges">
                  <span className="badge badge-accent">Featured Project</span>
                </div>
                <h3 className="project-card-title">macOS Portfolio Website</h3>
                <p className="project-card-desc">
                  Built a browser-based macOS desktop interface using React.js to showcase projects and technical skills through an interactive desktop-style experience.
                </p>

                <div className="project-features-list">
                  <div className="feature-pill"><CheckCircle2 size={14} /> Dock & Menu bar</div>
                  <div className="feature-pill"><CheckCircle2 size={14} /> Draggable windows</div>
                  <div className="feature-pill"><CheckCircle2 size={14} /> Focus management</div>
                  <div className="feature-pill"><CheckCircle2 size={14} /> App icons & Minimize</div>
                </div>

                <div className="project-tech-badges">
                  <span className="tech-badge">React.js</span>
                  <span className="tech-badge">JavaScript</span>
                  <span className="tech-badge">HTML5</span>
                  <span className="tech-badge">CSS3</span>
                </div>

                <div className="project-card-links">
                  <a href="#projects" className="btn btn-primary" data-hover="true">
                    Live Demo <ExternalLink size={16} />
                  </a>
                  <a 
                    href="https://github.com/yunuskhan045" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn btn-secondary" 
                    data-hover="true"
                  >
                    View Code <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Project 2 - DAWAT Restaurant */}
          <motion.div
            className="project-card glass-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="project-layout">
              {/* Interactive Mockup Container */}
              <div className="project-preview-side">
                <div className="restaurant-mockup">
                  <div className="rest-header">
                    <span className="rest-logo">🍽 DAWAT</span>
                    <div className="rest-cart">
                      <ShoppingBag size={14} />
                      <span className="rest-cart-count">{cartCount}</span>
                    </div>
                  </div>

                  <div className="rest-body">
                    <div className="rest-menu-list">
                      <div className="rest-menu-item">
                        <div className="food-info">
                          <span className="food-name">Tandoori Platter</span>
                          <span className="food-price">₹350</span>
                        </div>
                        <button 
                          className="rest-add-btn" 
                          onClick={() => incrementCart('Tandoori Platter')}
                        >
                          + Add
                        </button>
                      </div>
                      <div className="rest-menu-item">
                        <div className="food-info">
                          <span className="food-name">Paneer Butter Masala</span>
                          <span className="food-price">₹280</span>
                        </div>
                        <button 
                          className="rest-add-btn" 
                          onClick={() => incrementCart('Paneer Butter Masala')}
                        >
                          + Add
                        </button>
                      </div>
                    </div>

                    {/* Live delivery status flow widget */}
                    {orderStep > 0 && (
                      <div className="rest-order-widget" onClick={advanceOrderStep}>
                        <div className="order-widget-title">
                          <span>Status:</span>
                          <strong>
                            {orderStep === 1 && '🛒 Item Added'}
                            {orderStep === 2 && '🔥 Cooking Item'}
                            {orderStep === 3 && '🛵 Dispatched'}
                          </strong>
                        </div>
                        {selectedFood && (
                          <p className="order-widget-food">Order: 1x {selectedFood}</p>
                        )}
                        <div className="order-steps-bar">
                          <div className={`step-dot ${orderStep >= 1 ? 'completed' : ''}`} />
                          <div className={`step-line ${orderStep >= 2 ? 'completed' : ''}`} />
                          <div className={`step-dot ${orderStep >= 2 ? 'completed' : ''}`} />
                          <div className={`step-line ${orderStep >= 3 ? 'completed' : ''}`} />
                          <div className={`step-dot ${orderStep >= 3 ? 'completed' : ''}`} />
                        </div>
                        <p className="widget-action-hint">Click card to advance status</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Info Details Panel */}
              <div className="project-info-side">
                <div className="project-header-badges">
                  <span className="badge badge-accent">MERN Full-Stack</span>
                </div>
                <h3 className="project-card-title">Hotel Booking Website | DAWAT Restaurant</h3>
                <p className="project-card-desc">
                  Developed a full-stack restaurant ordering and management platform using the MERN stack, featuring customer authentication, menu browsing, order placement, and an admin management dashboard.
                </p>

                <div className="project-features-list">
                  <div className="feature-pill"><CheckCircle2 size={14} /> User Authentication</div>
                  <div className="feature-pill"><CheckCircle2 size={14} /> Interactive menu browsing</div>
                  <div className="feature-pill"><CheckCircle2 size={14} /> Cart & checkout flows</div>
                  <div className="feature-pill"><CheckCircle2 size={14} /> Live admin dashboard</div>
                </div>

                <div className="project-tech-badges">
                  <span className="tech-badge">React.js</span>
                  <span className="tech-badge">Node.js</span>
                  <span className="tech-badge">Express.js</span>
                  <span className="tech-badge">MongoDB</span>
                  <span className="tech-badge">JavaScript</span>
                </div>

                <div className="project-card-links">
                  <a 
                    href="https://dawat-delta.vercel.app/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn btn-primary" 
                    data-hover="true"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                  <a 
                    href="https://github.com/yunuskhan045" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn btn-secondary" 
                    data-hover="true"
                  >
                    View Code <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
