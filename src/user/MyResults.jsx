import { useEffect, useState } from "react";

function MyResults() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("userResult");

    if (saved) {
      setResult(JSON.parse(saved));
    }
  }, []);

  return (
    <div>
      <h2>My Results</h2>

      {result ? (
        <div className="result-card">
          <p><b>Score:</b> {result.score}</p>
          <p><b>Recommended Career:</b> {result.career}</p>
          <p><b>Date:</b> {result.date}</p>
        </div>
      ) : (
        <p>No results available.</p>
      )}
    </div>
  );
}

export default MyResults;