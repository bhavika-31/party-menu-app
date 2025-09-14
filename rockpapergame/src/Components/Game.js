import React, { Component } from "react";
import Button from "./Button";
import "./Game.css";
//import { RiCloseLine } from "react-icons/ri";
import { RiCloseLine } from "react-icons/ri";
import GameResultView from "./GameResultView";
export class Game extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showResult: false,
      myChoice: {},
      apponentChoice: {},
      score: 0,
      resultMessage: "",
      isPopupVisible: false,
    };
  }
  togglePopup = () => {
    this.setState((prevState) => ({
      isPopupVisible: !prevState.isPopupVisible,
    }));
  };
  onGetResult = () => {
    const { myChoice, apponentChoice, resultMessage } = this.state;
    // eslint-disable-next-line no-unused-vars
    const { id, image } = apponentChoice;
    return (
      <GameResultView
        myChoice={myChoice}
        apponentChoice={apponentChoice}
        resultMessage={resultMessage}
        playAgain={this.onClickPlayAgain}
      />
    );
  };

  onGetButtonId = (id, imageUrl) => {
    const { choicesList } = this.props;
    const number = Math.floor(Math.random() * choicesList.length);
    if (choicesList[number].id === "ROCK" && id === "SCISSORS") {
      this.setState((prevState) => ({
        showResult: true,
        myChoice: [id, imageUrl],
        apponentChoice: choicesList[number],
        score: prevState.score - 1,
        resultMessage: "YOU LOSE",
      }));
    } else if (choicesList[number].id === "ROCK" && id === "PAPER") {
      this.setState((prevState) => ({
        showResult: true,
        myChoice: [id, imageUrl],
        apponentChoice: choicesList[number],
        score: prevState.score + 1,
        resultMessage: "YOU WON",
      }));
    } else if (choicesList[number].id === "SCISSORS" && id === "ROCK") {
      this.setState((prevState) => ({
        showResult: true,
        myChoice: [id, imageUrl],
        apponentChoice: choicesList[number],
        score: prevState.score + 1,
        resultMessage: "YOU WON",
      }));
    } else if (choicesList[number].id === "SCISSORS" && id === "PAPER") {
      this.setState((prevState) => ({
        showResult: true,
        myChoice: [id, imageUrl],
        apponentChoice: choicesList[number],
        score: prevState.score - 1,
        resultMessage: "YOU LOSE",
      }));
    } else if (choicesList[number].id === "PAPER" && id === "ROCK") {
      this.setState((prevState) => ({
        showResult: true,
        myChoice: [id, imageUrl],
        apponentChoice: choicesList[number],
        score: prevState.score - 1,
        resultMessage: "YOU LOSE",
      }));
    } else if (choicesList[number].id === "PAPER" && id === "SCISSORS") {
      this.setState((prevState) => ({
        showResult: true,
        myChoice: [id, imageUrl],
        apponentChoice: choicesList[number],
        score: prevState.score + 1,
        resultMessage: "YOU WON",
      }));
    } else {
      this.setState({
        showResult: true,
        myChoice: [id, imageUrl],
        apponentChoice: choicesList[number],
        resultMessage: "IT IS DRAW",
      });
    }
  };

  onGetImages = () => {
    const { choicesList } = this.props;
    return (
      <div className="images-container">
        {choicesList.map((each) => (
          <Button
            key={each.id}
            buttonDetails={each}
            onGetId={this.onGetButtonId}
          />
        ))}
      </div>
    );
  };
  onClickPlayAgain = () => {
    this.setState({
      showResult: false,
    });
  };
  //   onGetResult = () => {
  //     const { apponentChoice, myChoice, resultMessage } = this.state;
  //     const { image } = apponentChoice;
  //     // eslint-disable-next-line
  //     return (
  //       <GameResultView
  //         myChoice={myChoice}
  //         apponentChoice={apponentChoice}
  //         resultMessage={resultMessage}
  //         playAgain={this.onClickPlayAgain}
  //       />
  //     );
  //   };
  render() {
    const { score, showResult, isPopupVisible } = this.state;
    return (
      <div className="container">
        <div className="score-container">
          <div className="heading-container">
            <h1>
              Rock
              <br />
              Paper
              <br />
              Scissors
            </h1>
          </div>
          <div className="score-card-container">
            <p>Score</p>
            <span>{score}</span>
          </div>
        </div>
        {showResult ? this.onGetResult() : this.onGetImages()}
        {/* <div className="popup-container">
          <Popup
            trigger={<button className="button"> Rules </button>}
            modal
            nested
          >
            <button type="button" onClick={() => close()}>
              <RiCloseLine />
            </button>
            <img
              src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
              alt="rules"
            />
          </Popup>
        </div> */}
        <div className="popup-container">
          <button
            className="popup-button"
            type="button"
            onClick={this.togglePopup}
          >
            Rules
          </button>
          {isPopupVisible && (
            <div className="popup-overlay">
              <div className="popup-box">
                <button
                  className="popup-close-button"
                  type="button"
                  onClick={this.togglePopup}
                >
                  <RiCloseLine size={24} />
                </button>
                <img
                  className="popup-rules-image"
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default Game;
