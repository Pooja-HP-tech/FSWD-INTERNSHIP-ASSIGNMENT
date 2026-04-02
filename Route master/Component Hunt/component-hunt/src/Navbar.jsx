import React from "react";

function Navbar({ setSearch }) {
  return (
    <div style={{ background: "#222", padding: "10px" }}>
      <input
        type="text"
        placeholder="Search videos..."
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default Navbar;

