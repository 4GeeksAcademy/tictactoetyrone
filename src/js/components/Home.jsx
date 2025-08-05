import React, { useState } from "react";
import Tile from "./Tile";
import Announcement from "./Announcement";
import ResetButton from "./ResetButton";
import checkWinner from "./checkWinner";



const Home = () => {
  const [tiles, setTiles] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const handleClick = (index) => {
    if (tiles[index] || checkWinner(tiles)) return;
    const newTiles = [...tiles];
    newTiles[index] = isXNext ? "X" : "O";
    setTiles(newTiles);
    setIsXNext(!isXNext);
    console.log("Clicked tile:", index);
  };

  const handleReset = () => {
    setTiles(Array(9).fill(null));
    setIsXNext(true);
    console.log("Game reset");
  };

  const winner = checkWinner(tiles);
  console.log("Winner:", winner);

  return (
    <div className="container">
      <h1>Tic Tac Toe in React.js</h1>
      <Announcement winner={winner} isXNext={isXNext} />
      <ResetButton onReset={handleReset} />
      <div className="board">
        {tiles.map((value, index) => (
          <Tile key={index} value={value} onClick={() => handleClick(index)} />
        ))}
      </div>
    </div>
  );
};

export default Home;