import React from "react";

function Denomintion(props) {
  const { am, updatedam } = props;
  const { value } = am;
  const changeAmount = () => {
    updatedam(value);
  };
  return (
    <div>
      <li>
        <button type="button" onClick={changeAmount}>
          {value}
        </button>
      </li>
    </div>
  );
}

export default Denomintion;
