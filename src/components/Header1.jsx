import React from "react";

function Header1({ darkMode, setDarkMode, font, setFont }) {
  return (
    <header className="header">
      <h2>Dictionary</h2>

      {/* FONT SELECT */}
      <select
        value={font}
        onChange={(e) => setFont(e.target.value)}
        className="font-select"
      >
        <option value="sans">Sans</option>
        <option value="serif">Serif</option>
      </select>

      {/* DARK MODE TOGGLE */}
      <label className="switch">
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
        <span className="slider"></span>
      </label>
    </header>
  );
}

export default Header1;
