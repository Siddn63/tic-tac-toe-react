import React, { useState } from 'react'
import './TicTacToe.css'
import cross_icon from '../assets/cross.png'
import circle_icon from "../assets/circle.png";

const TicTacToe = () => {

  const [count, setCount] = useState(0);
  const [data, setData] = useState(["","","","","","","","",""]);
  const [lock, setLock] = useState(false);
  const [winner, setWinner] = useState("");

  const toggle = (e, num) => {
    if (lock) return;
    if (data[num] !== "") return;

    let newData = [...data];

    if (count % 2 === 0) {
      newData[num] = "x";
    } else {
      newData[num] = "o";
    }

    setData(newData);
    setCount(count + 1);
    checkwin(newData);
  };

  const checkwin = (board) => {
    const wins = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    for (let combo of wins) {
      const [a,b,c] = combo;
      if (board[a] && board[a] === board[b] && board[b] === board[c]) {
        won(board[a]);
        return;
      }
    }
  };

  const won = (player) => {
    setWinner(player.toUpperCase());
    setLock(true);
  };
  return (
    <div className="container">
      <h1 className="title">
        {winner ? `Congratulations: ${winner} Wins` : <>Tic Tac Toe Game In <span>React</span></>}
      </h1>

      <div className="board">
        <div className="row1">
          <div className="boxes" onClick={()=>toggle(null,0)}>
            {data[0] && <img src={data[0] === "x" ? cross_icon : circle_icon} />}
          </div>
          <div className="boxes" onClick={()=>toggle(null,1)}>
            {data[1] && <img src={data[1] === "x" ? cross_icon : circle_icon} />}
          </div>
          <div className="boxes" onClick={()=>toggle(null,2)}>
            {data[2] && <img src={data[2] === "x" ? cross_icon : circle_icon} />}
          </div>
        </div>
        <div className="row2">
          <div className="boxes" onClick={()=>toggle(null,3)}>
            {data[3] && <img src={data[3] === "x" ? cross_icon : circle_icon} />}
          </div>
          <div className="boxes" onClick={()=>toggle(null,4)}>
            {data[4] && <img src={data[4] === "x" ? cross_icon : circle_icon} />}
          </div>
          <div className="boxes" onClick={()=>toggle(null,5)}>
            {data[5] && <img src={data[5] === "x" ? cross_icon : circle_icon} />}
          </div>
        </div>
        <div className="row3">
          <div className="boxes" onClick={()=>toggle(null,6)}>
            {data[6] && <img src={data[6] === "x" ? cross_icon : circle_icon} />}
          </div>
          <div className="boxes" onClick={()=>toggle(null,7)}>
            {data[7] && <img src={data[7] === "x" ? cross_icon : circle_icon} />}
          </div>
          <div className="boxes" onClick={()=>toggle(null,8)}>
            {data[8] && <img src={data[8] === "x" ? cross_icon : circle_icon} />}
          </div>
        </div>
      </div>

      <button className="reset" onClick={()=>{
        setData(["","","","","","","","",""]);
        setCount(0);
        setLock(false);
        setWinner("");
      }}>
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;