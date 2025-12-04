import React, { useState } from "react";

const Form = () => {
  const [num, setnum] = useState();
  const increment = () => {
    setnum(num + 1);
  };
  const decrement = () => {
    setnum(num - 1);
  };
  return (
    <>
      <div className="container">
        <h1>{num}</h1>
        <div className="btn">
          <button onClick={increment}>Increment</button>
          <button onClick={decrement}>decrement</button>
        </div>
      </div>
    </>
  );
};

export default Form;
