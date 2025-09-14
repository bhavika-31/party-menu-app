import React from "react";

const UserInput = (props) => {
  const { userInputDetails } = props;
  const { userEnteredText, textLength } = userInputDetails;

  return (
    <div>
      <div>
        {userEnteredText} : {textLength}
      </div>
    </div>
  );
};

export default UserInput;
