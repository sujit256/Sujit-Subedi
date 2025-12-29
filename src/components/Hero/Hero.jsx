import React from "react";
import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <div className={styles.greeting}>
          <span className={styles.wave}>👋</span>
          <span className={styles.greetingText}>Hello, I'm</span>
        </div>
        <h1 className={styles.title}>Sujit Subedi</h1>
        <div className={styles.roleContainer}>
          <span className={styles.roleText}>Full Stack Developer</span>
        </div>
        <p className={styles.description}>
          Passionate about building modern, responsive, and user-friendly web applications 
          with cutting-edge technologies.
        </p>
        <div className={styles.buttonGroup}>
          <a href="/Resume.pdf" target="_blank" className={styles.contactBtn}>
            <span className={styles.btnIcon}>📄</span>
            View Resume
          </a>
          <a href="#contact" className={styles.secondaryBtn}>
            <span className={styles.btnIcon}>✉️</span>
            Get In Touch
          </a>
        </div>
        <div className={styles.quickLinks}>
          <a href="https://github.com/sujit256" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/sujitsubedi16/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <span>LinkedIn</span>
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sujitsubedi567@gmail.com" target="_blank" className={styles.socialLink}>
            <span>Email</span>
          </a>
        </div>
      </div>
      
      <div className={styles.imageContainer}>
        <div className={styles.imageWrapper}>
          <img
            src={getImageUrl("hero/heroImage.png")}
            alt="Sujit Subedi"
            className={styles.heroImg}
          />
          <div className={styles.imageBorder}></div>
        </div>
        <div className={styles.floatingCard}>
          <div className={styles.cardContent}>
            <span className={styles.cardIcon}>💻</span>
            <div>
              <p className={styles.cardTitle}>Available for Work</p>
              <p className={styles.cardSubtitle}>Open to opportunities</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};