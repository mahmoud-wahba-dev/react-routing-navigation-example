import React, { useRef } from "react";

const RefComp = () => {
  const ref = useRef(null);
  const handleRef = () => {
    ref.current.focus();
    console.log(ref.current);
    
  };
  return (
    <div>
      RefComp
      <input type="text" ref={ref} />
      <div>
        <button onClick={handleRef}>click to focus in input</button>
      </div>
    </div>
  );
};

export default RefComp;
