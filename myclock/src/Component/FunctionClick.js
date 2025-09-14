import React from "react";

function FunctionClick() {
  function functionclock() {
    console.log("clicked");
  }
  return (
    <div>
      <button onClick={functionclock}>Click</button>
    </div>
  );
}

export default FunctionClick;
