import React, { Component } from "react";
class Clock extends Component {
  constructor(props) {
    super(props);

    this.state = {
      date: new Date(),
    };
  }
  componentDidMount() {
    this.timeId = setInterval(this.tick, 1000);
  }
  tick = () => {
    this.setState({
      date: new Date(),
    });
  };
  componentWillUnmount() {
    clearInterval(this.timeId);
  }
  render() {
    const { date } = this.state;
    return (
      <div>
        <h1>Clock</h1>
        <p>{date.toLocaleTimeString()}</p>
      </div>
    );
  }
}

export default Clock;
