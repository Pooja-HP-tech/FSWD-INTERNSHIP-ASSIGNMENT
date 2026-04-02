import React from "react";

function Sidebar() {
  return (
    <div style={{width:"200px", float:"left"}}>
      <ul>
        <li>Home</li>
        <li>Trending</li>
        <li>Subscriptions</li>
        <li>Library</li>
      </ul>
    </div>
  );
}

export default Sidebar;