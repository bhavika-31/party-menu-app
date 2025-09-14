import React from "react";
import "./google.css";

function Suggestionsearchlist(props) {
  const { pr, deleteuser } = props;
  const { suggestion } = pr;
  //////////////////const { suggestion } = suggestionDetails;

  const onDelete = () => {
    deleteuser(suggestion);
  };

  return (
    <>
      <li className="suggestion-item">
        <p className="suggestion-text">{suggestion}</p>
        <button type="button" className="arrow-button" onClick={onDelete}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
            alt="arrow"
            className="arrow"
          />
        </button>
      </li>
    </>
  );
}
export default Suggestionsearchlist;
