import React from "react";
import Header from "./components/Header.jsx";
import Feedback from "./components/FeedbackForm.jsx";
import Card from "./components/Card.jsx";

function App() {
  // Sample data for testing Card component
  const sampleData = [
    { name: "Yashi Tyagi", course: "Btech", feedback: "Very helpful course!" },
    { name: "Vandana Sharma", course: "Btech", feedback: "Great explanations and examples!" },
  ];

  return (
    <div>
      <Header />
      <Feedback />

      <h2 style={{ textAlign: "center" }}>Student Feedback Cards</h2>

      {sampleData.map((item, index) => (
        <Card
          key={index}
          name={item.name}
          course={item.course}
          feedback={item.feedback}
        />
      ))}
    </div>
  );
}

export default App;
   