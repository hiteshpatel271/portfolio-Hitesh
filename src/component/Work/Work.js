import React from 'react';

const Work = () => {
  return (
    <section id="work">
      <div className="container">
        <div className="section-label reveal">Portfolio</div>
        <h2 className="section-title reveal">Selected <em>Projects</em></h2>
        <p className="section-desc reveal">Things I've built — from side projects to serious apps.</p>
        <div className="projects-grid">
          <div className="project-card featured-card reveal">
            <div className="project-img">🌐</div>
            <div className="project-body">
              <div className="project-tag">Featured Project</div>
              <div className="project-title">CodeVarsha Platform</div>
              <div className="project-desc">A full-stack web platform built with React and Node.js. Features user authentication, dynamic routing, REST API integration, and a responsive, modern UI. Designed with performance and scalability in mind.</div>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">Node.js</span>
                <span className="tech-badge">Express</span>
                <span className="tech-badge">MongoDB</span>
                <span className="tech-badge">REST API</span>
              </div>
              <div className="project-links">
                <a href="#/" className="project-link">↗ Live Demo</a>
                <a href="#/" className="project-link">⌥ GitHub</a>
              </div>
            </div>
          </div>
          <div className="project-card reveal">
            <div className="project-img">🛒</div>
            <div className="project-body">
              <div className="project-tag">Web App</div>
              <div className="project-title">E-Commerce UI</div>
              <div className="project-desc">A responsive e-commerce frontend with product listings, cart state management, and smooth transitions.</div>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">CSS3</span>
                <span className="tech-badge">JavaScript</span>
              </div>
              <div className="project-links">
                <a href="#/" className="project-link">↗ View</a>
                <a href="#/" className="project-link">⌥ Code</a>
              </div>
            </div>
          </div>
          <div className="project-card reveal reveal-delay-1">
            <div className="project-img">📋</div>
            <div className="project-body">
              <div className="project-tag">Full Stack</div>
              <div className="project-title">Task Manager App</div>
              <div className="project-desc">A task management tool with CRUD operations, user sessions, and real-time updates. Built with MERN stack.</div>
              <div className="project-tech">
                <span className="tech-badge">MongoDB</span>
                <span className="tech-badge">Express</span>
                <span className="tech-badge">React</span>
                <span className="tech-badge">Node.js</span>
              </div>
              <div className="project-links">
                <a href="#/" className="project-link">↗ View</a>
                <a href="#/" className="project-link">⌥ Code</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
