import React, { useState } from "react";
import "../styles/Faq.css";

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>

      <div className={`faq-section ${activeIndex === 0 ? "active" : ""}`}>
        <h3 className="faq-question" onClick={() => toggleFAQ(0)}>
          Q1: What is this placement predictor app?
        </h3>
        <p className="faq-answer">
          This app predicts your placement chances based on your academic and skill inputs.
        </p>
      </div>

      <div className={`faq-section ${activeIndex === 1 ? "active" : ""}`}>
        <h3 className="faq-question" onClick={() => toggleFAQ(1)}>
          Q2: How do I use the placement form?
        </h3>
        <p className="faq-answer">
          Fill in your details in the Placement Form page and submit. You will get predictions and recommendations.
        </p>
      </div>

      <div className={`faq-section ${activeIndex === 2 ? "active" : ""}`}>
        <h3 className="faq-question" onClick={() => toggleFAQ(2)}>
          Q3: Is my data secure?
        </h3>
        <p className="faq-answer">
          Yes, your data is stored locally in your browser and is never sent to any server.
        </p>
      </div>

      <div className={`faq-section ${activeIndex === 3 ? "active" : ""}`}>
        <h3 className="faq-question" onClick={() => toggleFAQ(3)}>
          Q4: Who can use this app?
        </h3>
        <p className="faq-answer">
          Any student or professional looking for placement prediction and guidance can use this app.
        </p>
      </div>
    </div>
  );
}
