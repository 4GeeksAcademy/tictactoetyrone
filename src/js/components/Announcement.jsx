import React from "react";

const Announcement = ({ winner, isXNext }) => {
  if (winner) return <h2>{winner} wins!</h2>;
  return <h2>It is {isXNext ? "X" : "O"} turn!</h2>;
};

export default Announcement;
