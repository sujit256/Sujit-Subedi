import React from "react";
import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>
      
      <p className={styles.description}>
        Full Stack Developer from Kathmandu, Nepal. Passionate about building modern web applications 
        that solve real problems. Currently seeking internship or entry-level opportunities.
      </p>

      <div className={styles.content}>
        <div className={styles.profileCard}>
          <div className={styles.profileHeader}>
            <div className={styles.avatar}>SS</div>
            <div>
              <h3 className={styles.profileName}>Sujit Subedi</h3>
              <p className={styles.profileRole}>Full Stack Developer</p>
            </div>
          </div>
          
          <div className={styles.profileInfo}>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>📍</span>
              <span>Kathmandu, Nepal</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>💼</span>
              <span>Open to Opportunities</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>🎓</span>
              <span>Computer Science</span>
            </div>
        
          </div>

          <div className={styles.skillsOverview}>
            <h4 className={styles.skillsTitle}>Core Skills</h4>
            <div className={styles.skillBars}>
              <div className={styles.skillBar}>
                <div className={styles.skillInfo}>
                  <span>React & Next.js</span>
                  <span>90%</span>
                </div>
                <div className={styles.skillProgress}>
                  <div className={styles.skillFill} style={{width: '90%'}}></div>
                </div>
              </div>
              <div className={styles.skillBar}>
                <div className={styles.skillInfo}>
                  <span>Node.js & Express</span>
                  <span>85%</span>
                </div>
                <div className={styles.skillProgress}>
                  <div className={styles.skillFill} style={{width: '85%'}}></div>
                </div>
              </div>
              <div className={styles.skillBar}>
                <div className={styles.skillInfo}>
                  <span>MongoDB & SQL</span>
                  <span>80%</span>
                </div>
                <div className={styles.skillProgress}>
                  <div className={styles.skillFill} style={{width: '80%'}}></div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.profileQuote}>
            <p>"Turning ideas into real products with clean code and creativity"</p>
          </div>
        </div>

        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/cursorIcon.png")} alt="Cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>Frontend Developer</h3>
              <p>
                Building responsive and optimized web applications with modern frameworks. 
                Specialized in creating intuitive user interfaces with React and Next.js.
              </p>
              <div className={styles.techTags}>
                <span>React</span>
                <span>Next.js</span>
                <span>TypeScript</span>
                <span>TailwindCSS</span>
                <span>Redux</span>
                <span>Zustand</span>
              </div>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/serverIcon.png")} alt="Server icon" />
            <div className={styles.aboutItemText}>
              <h3>Backend Developer</h3>
              <p>
                Developing fast and optimized back-end systems and RESTful APIs. 
                Experience with database design and server-side architecture.
              </p>
              <div className={styles.techTags}>
                <span>Node.js</span>
                <span>Express</span>
                <span>MongoDB</span>
                <span>MySQL</span>
                <span>Prisma</span>
                <span>REST APIs</span>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};