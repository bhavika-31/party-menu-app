import React from "react";

function Person(props) {
  const { p } = props;
  return (
    <div>
      <h3>
        I am {p.name},My Occ is {p.Occ},My Skills are {p.skills}
      </h3>
    </div>
  );
}
export default Person;
