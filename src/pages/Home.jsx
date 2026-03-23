import { motion } from "framer-motion";
import { useState, useEffect } from "react";

function Home({ navigate }) {
  const quotes = [
    "🔥 Believe in yourself — your future is bright!",
    "📢 JAMB success starts with preparation!",
    "💡 Tech skills can change your life!",
    "🎯 The right career choice matters!",
  ];

  const [currentQuote, setCurrentQuote] = useState(0);

  // Change quote every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* 🔥 QUOTE BANNER */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2>{quotes[currentQuote]}</h2>
      </motion.div>

      {/* MAIN INTRO */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Welcome to PathFinder NG 🚀</h1>
        <p>Your career journey starts here.</p>
      </motion.div>

      {/* BUTTONS */}
      <motion.div
        className="card button-group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <button className="btn" onClick={() => navigate("quiz")}>
          Start Career Test
        </button>

        <button className="btn" onClick={() => navigate("chat")}>
          Ask AI
        </button>

        <button className="btn" onClick={() => navigate("mentors")}>
          Find Mentors
        </button>
      </motion.div>
    </div>
  );
}

export default Home;