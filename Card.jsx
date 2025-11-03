// src/components/Card.jsx
import React from "react";

function Card({ name, course, feedback }) {
  return (
    <div style={styles.card}>
      <h3>{name}</h3>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Feedback:</strong> {feedback}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    margin: "10px auto",
    maxWidth: "400px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
  },
};

export default Card;
