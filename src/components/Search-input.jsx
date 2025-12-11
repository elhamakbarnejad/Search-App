import React from "react";

export default function SearchInput({ inputValue, onValue }) {
  return (
    <div className="search-input-container">
      <input
        value={inputValue}
        onChange={(e) => {
          onValue(e.target.value);
        }}
        autoFocus
        type="text"
        className="search-input-input"
        placeholder="Search ..."
      />
    </div>
  );
}
