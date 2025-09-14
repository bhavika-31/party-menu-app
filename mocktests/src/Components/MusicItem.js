import React from "react";
import { AiOutlineDelete } from "react-icons/ai";

function MusicItem(props) {
  const { MusicItemDetails, onClickDeleteTrack } = props;
  const { id, imageUrl, name, genre, duration } = MusicItemDetails;
  const onDeleteTrack = () => {
    onClickDeleteTrack(id);
  };
  return (
    <div>
      <div>
        <img src={imageUrl} />
      </div>
      <div>
        <h1>{name}</h1>
        <h1>{genre}</h1>
      </div>
      <div className="duration-delete-container">
        <p className="duration">{duration}</p>
        <button
          type="button"
          className="delete-button"
          data-testid="delete"
          onClick={onDeleteTrack}
        >
          <AiOutlineDelete size={25} />
        </button>
      </div>
    </div>
  );
}

export default MusicItem;
