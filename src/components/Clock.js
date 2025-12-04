import React, { useState } from "react";

const Clock = () => {
  const currentTime = new Date().toLocaleTimeString();
  const [time, settime] = useState(currentTime);
  const update = () => {
    const currentTime = new Date().toLocaleTimeString();
    settime(currentTime);
  };
  setInterval(() => {
    update();
  }, 10000);
  return (
    <>
      <h1 style={{ textAlign: "center", color: "red" }}>Digital clock </h1>
      <h1 style={{ textAlign: "center" }}>{currentTime}</h1>
    </>
  );
};

export default Clock;
