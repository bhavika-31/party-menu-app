import React from "react";

function ChildCompoent(props) {
  return (
    <div>
      <button onClick={() => props.EventGreet("Nani")}>Click</button>
    </div>
  );
}

export default ChildCompoent;
