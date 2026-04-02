import React, { useRef } from 'react';

const Contact = () => {
  const btnRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (btnRef.current) {
      btnRef.current.textContent = '✓ Sent!';
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-label reveal">Get in touch</div>
        <h2 className="section-title reveal">Let's <em>work together</em></h2>
        <p className="section-desc reveal">Have a project in mind or just want to say hello? I'm always open to exciting new opportunities.</p>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div className="contact-details">
                <div className="contact-label">Email</div>
                <div href="mailto:hiteshpatel829073@gmail.com" className="contact-value">hiteshpatel829073@gmail.com</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <div className="contact-label">Location</div>
                <div className="contact-value">India 🇮🇳</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">💻</div>
              <div className="contact-details">
                <div className="contact-label">GitHub</div>
                <div className="contact-value">github.com/hiteshpatel271</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🕐</div>
              <div className="contact-details">
                <div className="contact-label">Status</div>
                <div className="contact-value" style={{ color: 'var(--accent3)' }}>● Available for hire</div>
              </div>
            </div>
          </div>
          <form className="contact-form reveal reveal-delay-2" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="Tell me about your project..." required></textarea>
            </div>
            <button type="submit" className="submit-btn" ref={btnRef}>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
