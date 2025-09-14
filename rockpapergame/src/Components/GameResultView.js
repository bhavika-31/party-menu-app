import React from "react";
import "./GameResultView.css";

const GameResultView = (props) => {
  const { myChoice, apponentChoice, resultMessage, playAgain } = props;
  // eslint-disable-next-line no-unused-vars
  const { id, imageUrl } = apponentChoice;

  const onClickPlayAgainButton = () => {
    playAgain();
  };
  return (
    <div className="show-result-container">
      <div className="result-images-container">
        <div className="result-text-img-container">
          <p>YOU</p>
          <img
            src={myChoice[1]}
            alt="your choice"
            className="result-image-item"
          />
        </div>
        <div className="result-text-img-container">
          <p className="result-text">OPPONENT</p>
          <img
            src={imageUrl}
            alt="opponent choice"
            className="result-image-item"
          />
        </div>
      </div>
      <p className="result-text">{resultMessage}</p>
      <div className="result-button-container">
        <button
          type="button"
          className="play-again-button"
          onClick={onClickPlayAgainButton}
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameResultView;
