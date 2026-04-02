import React from "react";
import VideoCard from "./VideoCard";

function VideoList() {
  return (
    <div style={{marginLeft:"220px"}}>
      <h3>Recommended Videos</h3>
      <VideoCard />
      <VideoCard />
      <VideoCard />
    </div>
  );
}

export default VideoList;