
import styles from "./Footer.module.css";
import {
  Instagram,
  Linkedin,
  Facebook,
  ArrowUpRight,
  ArrowUp,
  Code2,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Services", link: "#services" },
    { name: "Projects", link: "#projects" },
    { name: "Experience", link: "#experience" },
    { name: "Contact", link: "#contact" },
  ];

  const services = [
    "UI/UX Design",
    "Website Development",
    "E-commerce Development",
    "Graphic Design",
    "SEO Optimization",
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <a href="#home" className={styles.logo}>
              VIRAJ<span>.</span>
            </a>

            <h3>
              Turning Ideas Into <span>Digital Experiences.</span>
            </h3>

            <p>
              Website Designer & Developer passionate about creating
              modern, user-friendly and result-driven digital experiences.
            </p>

            <div className={styles.socials}>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linkColumn}>
            <h4>Quick Links</h4>

            <ul>
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.link}>{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className={styles.linkColumn}>
            <h4>My Services</h4>

            <ul>
              {services.map((service) => (
                <li key={service}>
                  <a href="#services">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className={styles.cta}>
            <span className={styles.available}>
              <span className={styles.dot}></span>
              Available for Projects
            </span>

            <h3>Have a project in mind?</h3>

            <p>Let's discuss how we can bring your ideas to life.</p>

            <a href="#contact" className={styles.ctaButton}>
              Let's Talk <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className={styles.bottom}>
          <p>
            © {currentYear} <strong>Viraj Pate.</strong> All Rights Reserved.
          </p>

          <p className={styles.credit}>
            Designed & Developed with <span>♥</span> by Viraj Pate
          </p>

          <a href="#home" className={styles.backToTop}>
            Back to Top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
