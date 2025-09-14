import React from "react";

function AppointmentItem(props) {
  const { appointmentDetails, toggleIsStarred } = props;
  const { title, date, id, isStarred } = appointmentDetails;
  const starImgUrl = isStarred
    ? "https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png"
    : "https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png";
  const onClickStar = () => {
    toggleIsStarred(id);
  };
  return (
    <li>
      <h1>{title}</h1>
      <button
        type="button"
        data-testid="star"
        className="star-button"
        onClick={onClickStar}
      >
        <img src={starImgUrl} className="star" alt="star" />
      </button>
      <p className="date">Date: {date}</p>
    </li>
  );
}

export default AppointmentItem;
