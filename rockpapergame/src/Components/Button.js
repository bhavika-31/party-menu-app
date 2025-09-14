import React from "react";

function Button(props) {
  const { buttonDetails, onGetId } = props;
  const { id, imageUrl } = buttonDetails;
  const lowerCaseId = id.toLowerCase();
  const onClickButton = () => {
    onGetId(id, imageUrl);
  };
  return (
    <li className="button-li-container">
      <button
        type="button"
        data-testid={`${lowerCaseId}Button`}
        className="button-image"
        onClick={onClickButton}
      >
        <img src={imageUrl} alt={id} className="image-item" />
      </button>
    </li>
  );
}
export default Button;
