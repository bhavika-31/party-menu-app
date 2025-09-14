import React from "react";

function TabItem(props) {
  const { tabDetails, clickTabItem } = props;
  const { displayText, tabId } = tabDetails;
  const tabChange = () => {
    clickTabItem(tabId);
  };
  return (
    <ul>
      <li>
        <button type="button" onClick={tabChange}>
          {displayText}
        </button>
      </li>
    </ul>
  );
}

export default TabItem;
