import React from 'react';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal">
            <div className="section-label">About me</div>
            <h2 className="section-title">Passionate about <em>web craft</em></h2>
            <p>
              Hey! I'm <strong>Hitesh Patidar</strong>, a full-stack developer based in India. I love crafting experiences that live on the web — from pixel-perfect interfaces to scalable server-side logic.
            </p>
            <p>
              My focus is on the <strong>JavaScript ecosystem</strong> — React on the frontend, Node.js on the backend. I believe great software is equal parts engineering and design sensibility.
            </p>
            <p>
              I'm always learning new things, contributing to projects, and pushing myself to write cleaner, smarter code every day. When I'm not coding, I'm exploring new frameworks or helping other developers grow.
            </p>
          </div>
          <div className="about-highlights reveal reveal-delay-2">
            <div className="highlight-item">
              <div className="highlight-icon">🎯</div>
              <div className="highlight-text">
                <strong>Frontend First</strong>
                <span>Pixel-perfect UI with React & modern CSS</span>
              </div>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">⚙️</div>
              <div className="highlight-text">
                <strong>Full Stack Ready</strong>
                <span>Node.js, Express, REST APIs & databases</span>
              </div>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">📍</div>
              <div className="highlight-text">
                <strong>Based in India</strong>
                <span>Open to remote & onsite opportunities</span>
              </div>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🚀</div>
              <div className="highlight-text">
                <strong>Always Growing</strong>
                <span>Learning new tech & best practices daily</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
