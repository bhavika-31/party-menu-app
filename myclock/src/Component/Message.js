import React, { Component } from "react";
class Message extends Component {
  constructor() {
    super();
    this.state = {
      message: "Hello ,Everyone",
    };
  }
  Changetext() {
    this.setState({
      message: "Thnakyou For Subscribing",
    });
  }

  render() {
    return (
      <>
        <h1>{this.state.message}</h1>
        <button onClick={() => this.Changetext()}>Subscribe</button>
      </>
    );
  }
}

export default Message;
