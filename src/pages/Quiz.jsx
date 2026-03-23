import { motion } from "framer-motion";
import { useState } from "react";

const questions = [
  {
    question: "Which subject do you enjoy the most?",
    options: [
      { text: "Mathematics", category: "Tech" },
      { text: "Biology", category: "Health" },
      { text: "Commerce", category: "Business" },
      { text: "Literature", category: "Creative" },
      { text: "Government", category: "Education" },
    ],
  },
  {
    question: "What activity do you enjoy most?",
    options: [
      { text: "Building or fixing things", category: "Tech" },
      { text: "Helping sick people", category: "Health" },
      { text: "Selling or negotiating", category: "Business" },
      { text: "Drawing or storytelling", category: "Creative" },
      { text: "Explaining things to others", category: "Education" },
    ],
  },
  {
    question: "Which environment suits you?",
    options: [
      { text: "Working with computers", category: "Tech" },
      { text: "Hospitals or laboratories", category: "Health" },
      { text: "Offices and meetings", category: "Business" },
      { text: "Studios or media spaces", category: "Creative" },
      { text: "Schools or training centers", category: "Education" },
    ],
  },
  {
    question: "What motivates you most?",
    options: [
      { text: "Solving complex problems", category: "Tech" },
      { text: "Saving lives", category: "Health" },
      { text: "Making money and leading", category: "Business" },
      { text: "Expressing creativity", category: "Creative" },
      { text: "Helping others grow", category: "Education" },
    ],
  },
  {
    question: "Which tool would you rather use?",
    options: [
      { text: "Laptop and coding tools", category: "Tech" },
      { text: "Medical equipment", category: "Health" },
      { text: "Financial reports", category: "Business" },
      { text: "Camera or design software", category: "Creative" },
      { text: "Books and whiteboards", category: "Education" },
    ],
  },
];

function Quiz({ navigate }) {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState({
    Tech: 0,
    Health: 0,
    Business: 0,
    Creative: 0,
    Education: 0,
  });

  function handleAnswer(category) {
    const updatedScores = {
      ...scores,
      [category]: scores[category] + 1,
    };

    setScores(updatedScores);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      navigate("result", updatedScores);
    }
  }

  return (
    <motion.div
      className="card"
      key={current}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2>{questions[current].question}</h2>

      <div className="grid">
        {questions[current].options.map((option, index) => (
          <button
            className="btn"
            key={index}
            onClick={() => handleAnswer(option.category)}
          >
            {option.text}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export default Quiz;