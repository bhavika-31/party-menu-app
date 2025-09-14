import React from "react";
import "./usernxtwave.css";

function Userdetailsnxtwave(props) {
  const { pr, deleteuser } = props;
  const { name, Skills, imgUrl } = pr;
  const onDelete = () => {
    deleteuser(name);
  };
  return (
    <>
      <li className="user-card-container">
        <img src={pr.imgUrl} className="avatar" alt="profile" />
        <div className="user-details-container">
          <h1 className="user-name">{name}</h1>
          <p className="user-designation">{Skills}</p>
        </div>
        <button>
          <button className="delete-button" onClick={onDelete}>
            <img
              src="https://assets.ccbp.in/frontend/react-js/cross-img.png"
              alt="cross"
              className="delete-img"
            />
          </button>
        </button>
      </li>
    </>
  );
}

export default Userdetailsnxtwave;
