import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeDisplay = () => {

  const { theme, toggleTheme } = useContext(ThemeContext);

  const styles = {
    backgroundColor: theme === "light" ? "#ffffff" : "#222222",
    color: theme === "light" ? "#000000" : "#ffffff",
    padding: "50px",
    textAlign: "center",
    minHeight: "100vh"
  };

  return (
    <div style={styles}>
      <h2>Current Theme: {theme}</h2>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeDisplay;