import { careers } from "./CareerData";
import { motion } from "framer-motion";

function CareerList() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2>Career Options</h2>

      {careers.map((career, index) => (
        <motion.div
          key={index}
          className="career-card"
          whileHover={{ scale: 1.03, y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <h3>{career.title}</h3>
          <p>{career.description}</p>
          <p><b>Skills:</b> {career.skills.join(", ")}</p>
          <p><b>Salary:</b> {career.salary}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default CareerList;