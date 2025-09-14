import React from "react";
import "./gallery.css";

function Thumbnail(props) {
  const { setimage, thumb } = props;
  const { id, thumbnailUrl } = thumb;
  const btnClicked = () => {
    setimage(id);
  };
  return (
    <li>
      <button type="button" onClick={btnClicked}>
        <img src={thumbnailUrl} alt="thumburl" />
      </button>
    </li>
  );
}

export default Thumbnail;
