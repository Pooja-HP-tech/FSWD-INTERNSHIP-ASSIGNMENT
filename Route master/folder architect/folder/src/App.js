import React, { useState, useEffect } from "react";

function App() {
  // 1. Safe state initialization
  const [folders, setFolders] = useState(() => {
    const saved = localStorage.getItem("folders");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [name, setName] = useState("");

  // 2. Save effect
  useEffect(() => {
    localStorage.setItem("folders", JSON.stringify(folders));
  }, [folders]);

  const addFolder = () => {
    if (name.trim() === "") return;
    setFolders([...folders, name]);
    setName("");
  };

  const deleteFolder = (index) => {
    setFolders(folders.filter((_, i) => i !== index));
  };

  // 3. The RENDER - Check that this return is clean!
  return (
    <div style={{ padding: "20px" }}>
      <h1>📁 Folder Architect</h1>
      
      <input
        type="text"
        placeholder="Enter folder name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addFolder}>Add</button>

      <ul>
        {folders.map((f, i) => (
          <li key={i}>
            {f} 
            <button onClick={() => deleteFolder(i)} style={{ marginLeft: "10px" }}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;