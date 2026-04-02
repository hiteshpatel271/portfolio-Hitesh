import React, { useEffect, useRef } from 'react';
import './index.css';
import Navbar from './component/Navbar/Navbar';
import Hero from './component/Hero/Hero';
import Marquee from './component/Marquee/Marquee';
import About from './component/About/About';
import Skills from './component/Skills/Skills';
import Work from './component/Work/Work';
import Contact from './component/Contact/Contact';
import Footer from './component/Footer/Footer';

function App() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  
  useEffect(() => {
    // Custom Cursor Logic
    let mx = 0, my = 0, rx = 0, ry = 0;
    
    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    
    let animationFrameId;
    const animCursor = () => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.left = mx - 6 + 'px';
        cursorRef.current.style.top = my - 6 + 'px';
        rx += (mx - rx - 18) * 0.12;
        ry += (my - ry - 18) * 0.12;
        ringRef.current.style.left = rx + 'px';
        ringRef.current.style.top = ry + 'px';
      }
      animationFrameId = requestAnimationFrame(animCursor);
    };
    animCursor();
    
    // Hover Effects
    const interactiveElements = document.querySelectorAll('a, button, .skill-chip, .project-card, input, textarea');
    
    const scaleUp = () => {
      if (cursorRef.current) cursorRef.current.style.transform = 'scale(2)';
      if (ringRef.current) ringRef.current.style.transform = 'scale(1.5)';
    };
    
    const scaleDown = () => {
      if (cursorRef.current) cursorRef.current.style.transform = 'scale(1)';
      if (ringRef.current) ringRef.current.style.transform = 'scale(1)';
    };
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', scaleUp);
      el.addEventListener('mouseleave', scaleDown);
    });

    // Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    
    reveals.forEach(el => observer.observe(el));
    
    // Active Nav logic
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    const handleScroll = () => {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 200) {
          current = s.id;
        }
      });
      navLinks.forEach(a => {
        if (a.getAttribute('href') === '#' + current) {
          a.classList.add('active');
        } else {
          a.classList.remove('active');
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', scaleUp);
        el.removeEventListener('mouseleave', scaleDown);
      });
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div>
      <div className="cursor" id="cursor" ref={cursorRef}></div>
      <div className="cursor-ring" id="cursorRing" ref={ringRef}></div>

      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
