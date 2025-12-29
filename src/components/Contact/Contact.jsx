import React, { useState } from "react";

import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      {/* Decorative background elements */}
      <div className={styles.bgOrb1} />
      <div className={styles.bgOrb2} />
      <div className={styles.bgOrb3} />

      <div className={styles.content}>
        {/* Text Section */}
        <div className={styles.textSection}>
          <h2 className={styles.title}>Let's Connect</h2>
          <p className={styles.subtitle}>Feel free to reach out!</p>
          <div className={styles.decorativeLine} />
          <p className={styles.description}>
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
        </div>

        {/* Links Section */}
        <div className={styles.linksSection}>
          <ContactLink
            icon="contact/emailIcon.png"
            label="Email"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sujitsubedi567@gmail.com"
            text="sujitsubedi567@gmail.com"
          />

          <ContactLink
            icon="contact/linkedinIcon.png"
            label="LinkedIn"
            href="https://www.linkedin.com/in/sujitsubedi16/"
            text="linkedin.com/sujitsubedi16"
          />
          <ContactLink
            icon="contact/githubIcon.png"
            label="Github"
            href="https://github.com/sujit256"
            text="github.com/sujit256"
          />
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.footerBottom}>
        <p>© Sujit. All rights reserved.</p>
      </div>
    </footer>
  );
};

const ContactLink = ({ icon, label, href, text }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      className={`${styles.link} ${isHovered ? styles.linkHovered : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className={styles.iconWrapper}>
        <img
          src={getImageUrl(icon)}
          alt={`${label} icon`}
          className={styles.icon}
        />
      </div>
      <div className={styles.linkContent}>
        <span className={styles.linkLabel}>{label}</span>
        <span className={styles.linkText}>{text}</span>
      </div>
      <div className={styles.arrow}>→</div>
    </a>
  );
};
