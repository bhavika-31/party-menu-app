import React from "react";
import FaqItem from "./FaqItem";

function Faqapp(props) {
  const { faqsList } = props;

  // const { id, questionText, answerText } = this.state;
  return (
    <div>
      <div>
        <h1>FAQs</h1>
        <ul>
          {faqsList.map((each) => (
            <FaqItem type={each.id} faqDetails={each} />
          ))}
        </ul>
        <div></div>
      </div>
    </div>
  );
}

export default Faqapp;
