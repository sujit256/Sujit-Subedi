import React, { useState } from "react";

import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../utils";

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, source },
  index
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`${styles.container} ${isHovered ? styles.hovered : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Decorative gradient top border */}
      <div className={`${styles.topBorder} ${isHovered ? styles.topBorderActive : ''}`} />

      {/* Image Container */}
      <div className={styles.imageContainer}>
        <img
          src={getImageUrl(imageSrc)}
          alt={`${title} preview`}
          className={styles.image}
        />
        <div className={`${styles.imageOverlay} ${isHovered ? styles.imageOverlayHovered : ''}`} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        {/* Skills */}
        <ul className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <li key={id} className={styles.skill}>
                {skill}
              </li>
            );
          })}
        </ul>

        {/* Links */}
        <div className={styles.links}>
          {demo && (
            <a href={demo} className={`${styles.link} ${styles.linkDemo}`} target="_blank" rel="noopener noreferrer">
              Demo
            </a>
          )}
          <a href={source} className={`${styles.link} ${styles.linkSource}`} target="_blank" rel="noopener noreferrer">
            Source
          </a>
        </div>
      </div>
    </div>
  );
};