// src/components/Header.jsx
import React from "react";

function Header() {
  return (
    <header style={styles.header}>
      <h1>Student Feedback App</h1>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "15px",
    textAlign: "center",
  },
};

export default Header;
