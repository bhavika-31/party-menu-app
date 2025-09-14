import React, { Component } from "react";
const PLUS_IMAGE =
  "https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png";
const MINUS_IMAGE =
  "https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png";

class FaqItem extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isActive: false,
    };
  }
  onToggleIsActive = () => {
    this.setState((prevState) => ({
      isActive: !prevState.isActive,
    }));
  };
  //   onToggleIsActive = () => {
  //     this.setState((prevState) => ({
  //       isActive: !prevState.isActive,
  //     }));
  //   };
  //   renderAnswer = () => {
  //     const { isActive } = this.state;
  //     const { faqDetails } = this.props;
  //     const { answerText } = faqDetails;
  //     if (isActive) {
  //       return (
  //         <div>
  //           <h1>{answerText}</h1>
  //         </div>
  //       );
  //     }
  //     return null;
  //   };
  renderAnswer = () => {
    const { faqDetails } = this.props;
    const { answerText } = faqDetails;
    const { isActive } = this.state;

    if (isActive) {
      return (
        <div>
          <hr className="horizontal-line" />
          <p className="answer">{answerText}</p>
        </div>
      );
    }
    return null;
  };

  render() {
    const { faqDetails } = this.props;
    const { questionText } = faqDetails;
    const { isActive } = this.state;
    // const { id, questionText, answerText } = faqDeatils;
    const im = isActive ? MINUS_IMAGE : PLUS_IMAGE;
    return (
      <li>
        <div>
          <h1>{questionText}</h1>
          <button type="button" onClick={this.onToggleIsActive}>
            <img src={im} />
          </button>
        </div>
        {this.renderAnswer()}
      </li>
    );
  }
}

export default FaqItem;
