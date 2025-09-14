import React, { Component } from "react";
import Clock from "./Clock";

class ClockApp extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showClock: false,
    };
  }

  toggle = () => {
    this.setState((prevState) => {
      const { showClock } = prevState;
      return {
        showClock: !showClock,
      };
    });
  };

  render() {
    const { showClock } = this.state;
    return (
      <div>
        <button type="button" onClick={this.toggle}>
          {showClock ? "Hide Clock" : "Show Clock"}
        </button>
        {showClock && <Clock />}
      </div>
    );
  }
}

export default ClockApp;
