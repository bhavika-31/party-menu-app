import React, { Component } from "react";

class Feedback extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isSelected: false,
    };
  }
  onClickEmoji = () => {
    this.setState({
      isSelected: true,
    });
  };
  renderFeedbackQuestion = () => {
    const { resources } = this.props;
    const { emojis } = resources;
    return (
      <div>
        <h1>How are you with our customer Performance?</h1>
        <ul>
          {emojis.map((each) => (
            <li>
              <button type="button" onClick={this.onClickEmoji}>
                <img src={each.imageUrl} />
                <p>{each.name}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  renderThankYouScreen = () => {
    const { resources } = this.props;
    const { loveEmojiUrl } = resources;
    return (
      <div>
        <img src={loveEmojiUrl} />
        <h1>Thankyou</h1>
      </div>
    );
  };
  render() {
    return (
      <div className="app-container">
        <div className="feedback-card">
          {this.state.isSelected
            ? this.renderThankYouScreen()
            : this.renderFeedbackQuestion()}
        </div>
      </div>
    );
  }
}

export default Feedback;
