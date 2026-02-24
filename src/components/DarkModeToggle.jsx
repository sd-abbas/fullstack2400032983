import { useEffect, useState } from "react";

function DarkModeToggle() {

  const [dark, setDark] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("darkMode", dark);
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)}>
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}

export default DarkModeToggle;