import React, { useState } from "react";

export default function Textform(props) {
  const btnClick = () => {
    console.log("upper btn clicked");
    let newtext = text.toUpperCase();
    setText(newtext);
    props.showAlert("Converted to upper Case", "success");
  };
  const btnLoClick = () => {
    //console.log("upper btn clicked");
    let newtext = text.toLowerCase();
    setText(newtext);
  };
  const btnCleClick = () => {
    //console.log("upper btn clicked");
    let newtext = "";
    setText(newtext);
  };
  const btnRevClick = () => {
    //console.log("upper btn clicked");
    let newtext = text.split("").reverse().join("");
    setText(newtext);
  };
  const speak = () => {
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    window.speechSynthesis.speak(msg);
  };
  const chngetext = (event) => {
    setText(event.target.value);
  };

  const [text, setText] = useState("Enter the text");
  return (
    <>
      <div
        style={{
          color: props.mode === "light" ? "black" : "white",
        }}
      >
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            id="myText"
            value={text}
            style={{
              backgroundColor: props.mode === "light" ? "dark" : "light",
              color: props.mode === "light" ? "dark" : "light",
            }}
            rows="8"
            onChange={chngetext}
          ></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={btnClick}>
          Convert to upeer case
        </button>
        <button className="btn btn-primary mx-2" onClick={btnLoClick}>
          Convert to Lower case
        </button>
        <button className="btn btn-primary mx-2" onClick={btnCleClick}>
          Clear text
        </button>
        <button className="btn btn-primary mx-2" onClick={btnRevClick}>
          Reverse text
        </button>
        <button className="btn btn-primary mx-2" onClick={speak}>
          speak
        </button>
      </div>
      <div
        className="container my-4"
        style={{
          color: props.mode === "light" ? "black" : "white",
        }}
      >
        <h1>Text summary</h1>
        <p>
          {text.split(" ").length} words and {text.length} characters
        </p>
      </div>
    </>
  );
}
