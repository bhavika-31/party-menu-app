import React, { Component } from "react";

class Counter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }
  decrease = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };
  increase() {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  }

  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>
        <div>
          <button onClick={() => this.increase()}>Increment</button>
          <button onClick={this.decrease}>Decrement</button>
        </div>
      </div>
    );
  }
}

export default Counter;
