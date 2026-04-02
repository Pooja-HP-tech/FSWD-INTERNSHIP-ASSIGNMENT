import React from "react";

function VideoCard({ title, channel }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <img src="https://picsum.photos/200/120" alt="thumbnail" />
      <h4>{title}</h4>
      <p>{channel}</p>
      <p>1M views • 1 day ago</p>
    </div>
  );
}

export default VideoCard;