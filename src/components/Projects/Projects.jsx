import React from "react";

import styles from "./Projects.module.css";

import projects from "../../data/projects.json";
import { ProjectCard } from "./ProjectCard";

export const Projects = () => {
  return (
    <section className={styles.container} id="projects">
      {/* Decorative background elements */}
      <div className={styles.bgOrb1} />
      <div className={styles.bgOrb2} />

      {/* Title Section */}
      <div className={styles.titleSection}>
        <h2 className={styles.title}>Projects</h2>
        <div className={styles.titleUnderline} />
      </div>

      {/* Projects Grid */}
      <div className={styles.projects}>
        {projects.map((project, id) => {
          return <ProjectCard key={id} project={project} index={id} />;
        })}
      </div>
    </section>
  );
};