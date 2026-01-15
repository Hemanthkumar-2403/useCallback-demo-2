import React, { useState, useCallback } from "react";
import Child from "./Child";

function Parent() {
  const [count, setCount] = useState(0);

  const handleChildClick = useCallback(() => {
    console.log("Current count:", count);
  }, [count]); // 👈 depends on count

  function handleParentClick() {
    setCount(count + 1);
  }

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={handleParentClick}>Parent Button</button>
      <Child onPress={handleChildClick} />
    </>
  );
}

export default Parent;
