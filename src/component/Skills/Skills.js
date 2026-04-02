import React from 'react';

const Skills = () => {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-label reveal">Tech Stack</div>
        <h2 className="section-title reveal">What I <em>work with</em></h2>
        <p className="section-desc reveal">Technologies and tools I use to build things that work beautifully.</p>
        <div className="skills-grid">
          <div className="skill-chip reveal"><span className="skill-icon">⚛️</span><div className="skill-name">React</div><div className="skill-type">Frontend</div></div>
          <div className="skill-chip reveal reveal-delay-1"><span className="skill-icon">🟨</span><div className="skill-name">JavaScript</div><div className="skill-type">Language</div></div>
          <div className="skill-chip reveal reveal-delay-2"><span className="skill-icon">🔷</span><div className="skill-name">TypeScript</div><div className="skill-type">Language</div></div>
          <div className="skill-chip reveal"><span className="skill-icon">🟩</span><div className="skill-name">Node.js</div><div className="skill-type">Backend</div></div>
          <div className="skill-chip reveal reveal-delay-1"><span className="skill-icon">🚂</span><div className="skill-name">Express</div><div className="skill-type">Framework</div></div>
          <div className="skill-chip reveal reveal-delay-2"><span className="skill-icon">🍃</span><div className="skill-name">MongoDB</div><div className="skill-type">Database</div></div>
          <div className="skill-chip reveal"><span className="skill-icon">🎨</span><div className="skill-name">CSS3</div><div className="skill-type">Styling</div></div>
          <div className="skill-chip reveal reveal-delay-1"><span className="skill-icon">📄</span><div className="skill-name">HTML5</div><div className="skill-type">Markup</div></div>
          <div className="skill-chip reveal reveal-delay-2"><span className="skill-icon">🐙</span><div className="skill-name">Git</div><div className="skill-type">Version Control</div></div>
          <div className="skill-chip reveal"><span className="skill-icon">🔌</span><div className="skill-name">REST API</div><div className="skill-type">Integration</div></div>
          <div className="skill-chip reveal reveal-delay-1"><span className="skill-icon">📦</span><div className="skill-name">npm</div><div className="skill-type">Package Manager</div></div>
          <div className="skill-chip reveal reveal-delay-2"><span className="skill-icon">🖥️</span><div className="skill-name">VS Code</div><div className="skill-type">Editor</div></div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
