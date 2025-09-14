import React, { Component } from "react";

class StopWatchTimer extends Component {
  constructor(props) {
    super(props);

    this.state = {
      iniseconds: 0,
      isTimerRunning: false,
    };
  }
  componentWillUnmount() {
    clearInterval(this.timeInterval);
  }
  renderMinutes = () => {
    const { iniseconds } = this.state;
    const minutes = Math.floor(iniseconds / 60);
    return minutes > 9 ? minutes : `0${minutes}`;
  };
  renderSeconds = () => {
    const { iniseconds } = this.state;
    const seconds = Math.floor(iniseconds % 60);
    return seconds > 9 ? seconds : `0${seconds}`;
  };
  forceUpdate = () => {
    this.setState((prevState) => ({
      iniseconds: prevState.iniseconds + 1,
    }));
  };
  onStart = () => {
    this.timeInterval = setInterval(this.forceUpdate, 1000);
    this.setState({ isTimerRunning: true });
  };
  onStop = () => {
    clearInterval(this.timeInterval);
    this.setState({ isTimerRunning: false });
  };
  onReset = () => {
    clearInterval(this.timeInterval);
    this.setState({ isTimerRunning: false, iniseconds: 0 });
  };
  //   renderSeconds = () => {
  //     const { timeElapsedInSeconds } = this.state;
  //     const seconds = Math.floor(timeElapsedInSeconds % 60);

  //     if (seconds < 10) {
  //       return `0${seconds}`;
  //     }
  //     return seconds;
  //   };

  //   renderMinutes = () => {
  //     const { timeElapsedInSeconds } = this.state;
  //     const minutes = Math.floor(timeElapsedInSeconds / 60);

  //     if (minutes < 10) {
  //       return `0${minutes}`;
  //     }
  //     return minutes;
  //   };
  render() {
    const { iniseconds } = this.state;
    const timerop = `${this.renderMinutes()}:${this.renderSeconds()}`;
    return (
      <div>
        <div>
          <h1>StopWatch</h1>
          <div>
            <img
              className="timer-image"
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              alt="stopwatch"
            />
            <p>Timer</p>
          </div>
          <h1>{timerop}</h1>
          <button type="button" onClick={this.onStart}>
            Start
          </button>
          <button type="button" onClick={this.onStop}>
            Stop
          </button>
          <button type="button" onClick={this.onReset}>
            Reset
          </button>
        </div>
      </div>
    );
  }
}

export default StopWatchTimer;
