import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function TestResult() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const loggedUser = localStorage.getItem("loggedInUser");

    if (!loggedUser) return;

    const attempts =
      JSON.parse(localStorage.getItem("attempts")) || [];

    const myResults = attempts
      .filter((a) => a.user === loggedUser)
      .reverse();

    setResults(myResults);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="form-title">My Test Results</h2>

      {results.length === 0 ? (
        <p>No test results found. Please complete a test.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            background: "#f8f9ff",
            borderRadius: "10px",
            marginTop: "15px",
            overflow: "hidden"
          }}
        >
          <thead style={{ background: "#d8e7ff" }}>
            <tr>
              <th>Test Type</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {results.map((res, index) => (
              <tr key={index}>
                <td>{res.testType}</td>
                <td>{res.score}</td>
                <td>{new Date(res.date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </motion.div>
  );
}

export default TestResult;