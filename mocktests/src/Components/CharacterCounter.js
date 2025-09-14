import React, { Component } from "react";
import UserInput from "./UserInput";
import { v4 } from "uuid";
export class CharacterCounter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      userInputsList: [],
      userInput: "",
    };
  }
  renderUserInputs = () => {
    const { userInputsList } = this.state;
    return userInputsList.length === 0 ? (
      <img
        className="empty-image"
        src="https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png"
        alt="no user inputs"
      />
    ) : (
      userInputsList.map((eachItem) => (
        <UserInput key={eachItem.id} userInputDetails={eachItem} />
      ))
    );
  };
  onText = (event) => {
    this.setState({
      userInput: event.target.value,
    });
  };
  onAddUserInput = (event) => {
    event.preventDefault();
    const { userInput } = this.state;
    const newUserInput = {
      id: v4(),
      userEnteredText: userInput,
      textLength: userInput.length,
    };
    this.setState((prevState) => ({
      userInputsList: [...prevState.userInputsList, newUserInput],
      userInput: "",
    }));
  };
  render() {
    const { userInput } = this.state;
    return (
      <div>
        <div className="left-panel">
          <div className="info-card-container">
            <p className="info">
              Count the characters like a <br />
              Boss...
            </p>
          </div>
          <ul className="user-inputs-list">{this.renderUserInputs()}</ul>
        </div>
        <div>
          <h1>Character Counter</h1>
          <form onSubmit={this.onAddUserInput}>
            <input type="text" value={userInput} onChange={this.onText} />
            <button type="submit">Add</button>
            {/* <form onSubmit={this.onAddUserInput}>
            <input
              className="input"
              type="text"
              value={userInput}
              onChange={this.onChangeUserInput}
              placeholder="Enter the characters here"
            />
            <button type="submit">Add</button> */}
          </form>
        </div>
      </div>
    );
  }
}

export default CharacterCounter;
