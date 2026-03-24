import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import VideoList from "./VideoList";
import Footer from "./Footer";

function App() {

  const [search, setSearch] = useState("");

  return (
    <div>
      <Navbar setSearch={setSearch} />
      <Sidebar />
      <VideoList search={search} />
      <Footer />
    </div>
  );
}

export default App;