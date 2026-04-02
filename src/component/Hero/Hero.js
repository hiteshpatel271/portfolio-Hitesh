import React from 'react';
import hiteshPhoto from './hiteshphoto1.png';

const Hero = () => {
  return (
    <section id="home">
      <div className="hero-bg-orb orb1"></div>
      <div className="hero-bg-orb orb2"></div>
      <div className="hero-bg-orb orb3"></div>
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow">Available for work</div>
          <h1 className="hero-name">
            HITESH<br />
            <span className="last">PATIDAR</span>
          </h1>
          <p className="hero-title">Frontend-Focused Full Stack Developer</p>
          <p className="hero-desc">
            Crafting things for the internet from India. I work deep within the JavaScript ecosystem — turning ideas into scalable, performant web experiences. Always learning. Always building.
          </p>
          <div className="hero-btns">
            <a href="#work" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-outline">Let's Talk</a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-num">2<span>+</span></div>
              <div className="stat-label">Years Coding</div>
            </div>
            <div className="stat">
              <div className="stat-num">10<span>+</span></div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat">
              <div className="stat-num">∞</div>
              <div className="stat-label">Lines of Code</div>
            </div>
          </div>
        </div>
        <div className="hero-avatar-wrap">
          <div className="hero-avatar-box">
            <img src={hiteshPhoto} alt="Hitesh Patidar" className="hero-avatar-img" />
            <div className="avatar-tag">
              <strong>Hitesh Patidar</strong>
              Full Stack Developer · India 🇮🇳
            </div>
          </div>
          <div className="hero-badge">Open to<br />Work</div>
        </div>
      </div>
      <div className="hero-line"></div>
    </section>
  );
};

export default Hero;
