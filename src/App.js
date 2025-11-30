import { useState, useEffect } from "react";
import Header from "./components/Header1";
import SearchBar from "./components/SearchBar";
import WordResult from "./components/WordResult";
import "./App.css";

function App() {
  const [word, setWord] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  // REMOVE REDUX completely → you don't use redux now
  const [darkMode, setDarkMode] = useState(false);
  const [font, setFont] = useState("sans");

  // Apply font
  useEffect(() => {
    document.body.style.fontFamily =
      font === "serif" ? "Georgia, serif" : "Arial, sans-serif";
  }, [font]);

  // Apply dark/light mode
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  // Fetch word when word changes
  useEffect(() => {
    if (!word) {
      setError("Please enter a word.");
      setData(null);
      return;
    }

    async function fetchWord() {
      try {
        const res = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );

        if (!res.ok) {
          setError("❌ Word not found.");
          setData(null);
          return;
        }

        const json = await res.json();

        if (!Array.isArray(json)) {
          setError("❌ Word not found.");
          setData(null);
          return;
        }

        setError("");
        setData(json[0]);
      } catch (err) {
        console.log("Error:", err);
        setError("⚠ Something went wrong. Try again.");
        setData(null);
      }
    }

    fetchWord();
  }, [word]);

  return (
    <div className="container">
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        font={font}
        setFont={setFont}
      />

      <SearchBar setWord={setWord} />

      {error && <p style={{ color: "red", marginTop: "20px" }}>{error}</p>}

      {data && <WordResult data={data} />}
    </div>
  );
}

export default App;
