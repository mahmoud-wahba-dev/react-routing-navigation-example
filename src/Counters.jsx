import React, { useState } from "react";
import { Counter } from "./Counter";

const Counters = () => {
  const [countersData, setCountersData] = useState([
    { id: 1, count: 0 },
    { id: 2, count: 0 },
    { id: 3, count: 0 },
    { id: 4, count: 0 },
  ]);

  const incHanler = (id) => {
    console.log("fired +");
    console.log(id);
    setCountersData((prevState) =>
      prevState.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  };
  const decHandler = (id) => {
    console.log("fired -");
    console.log(id);
    setCountersData((prevState) =>
      prevState.map((item) =>
        item.id === id ? { ...item, count: item.count - 1 } : item,
      ),
    );
  };
  return (
    <div style={{ marginTop: "4rem" }}>
      Counters the parent
      {countersData.map((item) => (
        <Counter
          key={item.id}
          data={item}
          onInc={incHanler}
          onDec={decHandler}
        />
      ))}
    </div>
  );
};

export default Counters;
