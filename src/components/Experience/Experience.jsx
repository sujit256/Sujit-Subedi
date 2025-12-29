import React from "react";
import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import { getImageUrl } from "../../utils";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      
       <div className={styles.titleSection}>
              <h2 className={styles.title}>Projects</h2>
              <div className={styles.titleUnderline} />
            </div>
        <p className={styles.subtitle}>Technologies I work with</p>

      <div className={styles.content}>
        <div className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <div key={id} className={styles.skill}>
                <div className={styles.skillImageContainer}>
                  <img src={getImageUrl(skill.imageSrc)} alt={skill.title} />
                </div>
                <p className={styles.skillTitle}>{skill.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};