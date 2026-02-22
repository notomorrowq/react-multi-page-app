import React from "react";
import styles from "./Pages.module.css";

const Home = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Home</h1>
      <p className={styles.text}>
        Welcome! This is a simple multi-page React app using React Router.
      </p>
    </div>
  );
};

export default Home;