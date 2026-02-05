// components/FAQSection.jsx
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "./FAQSection.css";

const faqs = [
  {
    question: "How can I sell my car on CarConnect?",
    answer: "Register, list your car with photos and documents, and our admin team will verify your listing before it goes live."
  },
  {
    question: "Can I rent a car for a day?",
    answer: "Yes! Our platform allows flexible rental periods starting from 24 hours."
  },
  {
    question: "Are all listings verified?",
    answer: "Yes. Our team verifies each listing to ensure accuracy and prevent scams."
  },
  {
    question: "What payment methods are supported?",
    answer: "We support online payments via credit/debit cards, UPI, and net banking."
  }
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-card">
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <h3>{faq.question}</h3>
              <span className="faq-icon">
                {activeIndex === index ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </div>
            <div
              className={`faq-answer ${activeIndex === index ? "open" : ""}`}
              style={{ maxHeight: activeIndex === index ? "200px" : "0px" }}
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
