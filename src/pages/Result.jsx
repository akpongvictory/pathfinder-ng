import { motion } from "framer-motion";
import careers from "../data/careers";

function Result({ data, navigate }) {
  if (!data) {
    return <h2>No results yet</h2>;
  }

  const topCareer = Object.keys(data).reduce((a, b) =>
    data[a] > data[b] ? a : b
  );

  const careerInfo = careers[topCareer];

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Your Career Recommendation 🎯</h1>

      {/* Career Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2>{careerInfo.title}</h2>
        <p>{careerInfo.suggestion}</p>
      </motion.div>

      {/* Reason */}
      <motion.div
        className="card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p>
          <strong>Why this fits you:</strong> {careerInfo.reason}
        </p>
      </motion.div>

      {/* UTME Subjects */}
      <motion.div
        className="card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <h3>Recommended UTME Subjects:</h3>
        <ul>
          {careerInfo.utme.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>
      </motion.div>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <button className="btn" onClick={() => navigate("home")}>
          Back to Home
        </button>
      </motion.div>
    </motion.div>
  );
}

export default Result;