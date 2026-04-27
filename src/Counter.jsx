import React from "react";

export const Counter = ({ data, onInc, onDec }) => {
  const { id, count } = data;

  return (
    <div
      style={{
        display: "flex",
        gap: "2rem",
        flexDirection: "column",
        marginBlock: "3rem",
      }}
    >
      Counter the child
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "4rem",
          alignItems: "center",
        }}
      >
        child id : {id}
        <button onClick={() => onInc(id)}>+</button>
        <span>{count}</span>
        <button onClick={() => onDec(id)}>-</button>
      </div>
    </div>
  );
};
