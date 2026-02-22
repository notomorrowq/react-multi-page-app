import React from "react";
import styles from "./Pages.module.css";

const Contact = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Contact</h1>
      <p className={styles.text}>Email: hello@example.com</p>
      <p className={styles.text}>Phone: +123 456 789</p>
      <p className={styles.text}>Address: 123 React Street</p>
    </div>
  );
};

export default Contact;