import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    const fieldMap = {
      'form-name': 'name',
      'form-email': 'email',
      'form-subject': 'subject',
      'form-message': 'message'
    };
    
    const field = fieldMap[id];
    setFormData(prev => ({ ...prev, [field]: value }));

    // Reset error indicator if user begins typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: false }));
    }
  };

  const validateEmail = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      name: !formData.name.trim(),
      email: !formData.email.trim() || !validateEmail(formData.email),
      message: !formData.message.trim()
    };

    setErrors(newErrors);

    // If no errors, proceed with simulated submission
    if (!newErrors.name && !newErrors.email && !newErrors.message) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      }, 1500);
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <div className="section-header scroll-reveal revealed">
          <span className="section-tagline">Get In Touch</span>
          <h2 className="section-title">Let's Connect</h2>
          <div className="title-underline"></div>
        </div>

        <div className="contact-grid">
          {/* Left side: Direct Contacts */}
          <div className="contact-info-col scroll-reveal revealed">
            <div className="glass-card contact-card">
              <h3>Contact Information</h3>
              <p>Feel free to reach out for internship roles, full stack projects, or just to chat about web technology.</p>
              
              <div className="contact-methods">
                <a href="mailto:elango040806@gmail.com" className="method-item">
                  <div className="method-icon"><i className="fa-regular fa-envelope"></i></div>
                  <div className="method-text">
                    <span className="method-label">Email Me</span>
                    <span className="method-val">elango040806@gmail.com</span>
                  </div>
                </a>

                <a href="tel:+917811806302" className="method-item">
                  <div className="method-icon"><i class="fa-solid fa-phone"></i></div>
                  <div className="method-text">
                    <span className="method-label">Call Me</span>
                    <span className="method-val">+91 7811806302</span>
                  </div>
                </a>

                <div className="method-item">
                  <div className="method-icon"><i className="fa-solid fa-location-dot"></i></div>
                  <div className="method-text">
                    <span className="method-label">Location</span>
                    <span className="method-val">Namakkal, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>

              <div className="contact-socials">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="https://github.com/Elangosandhiya" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile"><i className="fa-brands fa-github"></i></a>
                <a href="https://www.figma.com/files/team/1600921102145583799/project/547576703?fuid=1600921100315302430" target="_blank" rel="noopener noreferrer" aria-label="Figma Profile"><i className="fa-brands fa-figma"></i></a>
              </div>
            </div>
          </div>

          {/* Right side: Contact Form */}
          <div className="contact-form-col scroll-reveal revealed">
            <div className="glass-card form-card">
              <h3>Send a Message</h3>
              <form id="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={`input-group ${errors.name ? 'invalid' : ''} ${formData.name ? 'has-value' : ''}`}>
                    <input 
                      type="text" 
                      id="form-name" 
                      required 
                      placeholder=" "
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="form-name">Your Name</label>
                    <span className="error-msg">Name is required</span>
                  </div>
                  <div className={`input-group ${errors.email ? 'invalid' : ''} ${formData.email ? 'has-value' : ''}`}>
                    <input 
                      type="email" 
                      id="form-email" 
                      required 
                      placeholder=" "
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="form-email">Your Email</label>
                    <span className="error-msg">Please enter a valid email</span>
                  </div>
                </div>
                <div className={`input-group ${formData.subject ? 'has-value' : ''}`}>
                  <input 
                    type="text" 
                    id="form-subject" 
                    placeholder=" "
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="form-subject">Subject</label>
                </div>
                <div className={`input-group ${errors.message ? 'invalid' : ''} ${formData.message ? 'has-value' : ''}`}>
                  <textarea 
                    id="form-message" 
                    required 
                    rows="5" 
                    placeholder=" "
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                  <label htmlFor="form-message">Your Message</label>
                  <span className="error-msg">Message is required</span>
                </div>
                <button type="submit" className="btn btn-primary btn-submit" id="btn-submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span>Sending...</span>
                      <i className="fa-solid fa-spinner fa-spin"></i>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <i className="fa-regular fa-paper-plane"></i>
                    </>
                  )}
                </button>
              </form>
              
              {/* Success Message Panel */}
              <div className={`form-success-overlay ${showSuccess ? 'active' : ''}`} id="form-success">
                <div className="success-content">
                  <div className="success-icon"><i className="fa-solid fa-circle-check"></i></div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
                  <button 
                    type="button" 
                    className="btn btn-primary" 
                    id="btn-success-close"
                    onClick={handleCloseSuccess}
                  >
                    Send Another
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
