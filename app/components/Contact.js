"use client";

import { useState } from "react";
import styles from "./Contact.module.css";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  Instagram,
  Linkedin,
  Facebook,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Replace this with your actual email address.
  const contactEmail = "your-email@example.com";

  // Replace this with your WhatsApp number including country code.
  // Example: 919876543210
  const whatsappNumber = "91XXXXXXXXXX";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailSubject = encodeURIComponent(formData.subject);
    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${contactEmail}?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.tag}>GET IN TOUCH</span>
          <h2>
            Let's Build Something <span>Great Together.</span>
          </h2>
          <p>
            Have a project in mind? Let's discuss your ideas and create
            something meaningful for your business.
          </p>
        </div>

        <div className={styles.contactGrid}>
          {/* Left Side */}
          <div className={styles.contactInfo}>
            <h3>Let's Talk About Your Project</h3>
            <p className={styles.infoText}>
              Whether you need an e-commerce website, business website or
              creative design, I'm ready to help you take your business online.
            </p>

            <div className={styles.infoList}>
              <a
                href={`mailto:${contactEmail}`}
                className={styles.infoItem}
              >
                <span className={styles.infoIcon}>
                  <Mail size={20} />
                </span>
                <span>
                  <small>Email Me</small>
                  <strong>{contactEmail}</strong>
                </span>
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.infoItem}
              >
                <span className={styles.infoIcon}>
                  <Phone size={20} />
                </span>
                <span>
                  <small>WhatsApp</small>
                  <strong>Let's Connect</strong>
                </span>
              </a>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <MapPin size={20} />
                </span>
                <span>
                  <small>Location</small>
                  <strong>Mumbai, Maharashtra, India</strong>
                </span>
              </div>
            </div>

            <div className={styles.socialArea}>
              <h4>Follow Me</h4>
              <div className={styles.socialLinks}>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={19} />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={19} />
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook size={19} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            <h3>Send Me a Message</h3>

            <div className={styles.field}>
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="What is your project about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Message <Send size={17} />
            </button>

            <p className={styles.formNote}>
              Submitting opens your default email application with your message
              prepared.
            </p>
          </form>
        </div>

        <div className={styles.bottomNote}>
          <p>Have an idea? Let's turn it into reality.</p>
          <a href="#home">
            Back to Top <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}