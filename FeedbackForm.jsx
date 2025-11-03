// src/components/Feedback.jsx
import React, { useState } from "react";

function Feedback() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    console.log("Name:", name);
    console.log("Course:", course);
    console.log("Feedback:", feedback);

    // Clear input fields after submission
    setName("");
    setCourse("");
    setFeedback("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
        required
      />
      <input
        type="text"
        placeholder="Enter your course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        style={styles.input}
        required
      />
      <textarea
        placeholder="Enter your feedback"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        style={styles.textarea}
        required
      ></textarea>
      <button type="submit" style={styles.button}>
        Submit Feedback
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    margin: "20px auto",
    maxWidth: "400px",
  },
  input: {
    margin: "10px 0",
    padding: "10px",
    width: "100%",
  },
  textarea: {
    margin: "10px 0",
    padding: "10px",
    width: "100%",
    height: "80px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 20px",
    cursor: "pointer",
  },
};

export default Feedback;
