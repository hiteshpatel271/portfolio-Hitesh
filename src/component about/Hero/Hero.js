import React from 'react'
import './Hero.css'
import hiteshphoto1 from './hiteshphoto1.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <h2>Hello I'm</h2>
        <h1>HITESH PATIDAR</h1>
        <h3>Frontend focused Full Stack Developer</h3>
        <p>
          I am full-stack developer based in India, crafting things for the internet
          using the technologies I know and learning new stuff every day. I mostly
          work with JavaScript ecosystem and tools.
        </p>
        <div className="btn-group">
          <button className="btn-first">CodeVarsha</button>
          <button className="btn-secont">Project</button>
          <br />
          <br />
        </div>
        <br /><br />
      </div>
      <div>
        <img src={hiteshphoto1} alt="photo" />
      </div>
    </section>
  )
}

export default Hero
