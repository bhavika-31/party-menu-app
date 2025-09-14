import React from "react";
import "./appstore.css";
function AppItem(props) {
  const { appDetails } = props;
  const { imageUrl, appName, category, appId } = appDetails;
  return (
    <>
      <li className="apps">
        <img src={imageUrl} alt="imtext" className="img1" />
      </li>
      <div>
        <h1>{appName}</h1>
      </div>
    </>
  );
}

export default AppItem;
