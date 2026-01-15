import React from "react";

const Child = React.memo(function Child({ onPress }) {
  console.log("Child rendered");
  return <button onClick={onPress}>Child Button</button>;
});

export default Child;
