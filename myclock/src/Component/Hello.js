import React from "react";
const Hello = (props) => {
  //return React.createElement(
  //"div",
  //null,
  //React.createElement("h1", null, "Hii,Chinni")
  //);
  const { name, heroname } = props;
  return (
    <div>
      <h1>
        Hii,{name},...Good Morning {heroname}
      </h1>
      {props.children}
    </div>
  );
};
export default Hello;
