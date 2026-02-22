import React from "react";
import styles from "./Pages.module.css";

const About = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>About</h1>
      <p className={styles.text}>
        Hi! I'm a React student building small projects to learn components,
        props, state, and routing.
      </p>
    </div>
  );
};

export default About;