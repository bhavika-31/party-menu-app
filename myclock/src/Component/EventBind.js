import React, { Component } from "react";

class EventBind extends Component {
  constructor(props) {
    super(props);

    this.state = {
      msg: "Hello",
    };
    // this.EventClick = this.EventClick.bind(this);
  }
  //   EventClick  ()  {
  //     this.setState({
  //       msg: "Good Bye!!",
  //     });
  //   };
  EventClick = () => {
    this.setState({
      msg: "Good Bye!!",
    });
  };

  render() {
    return (
      <div>
        <div>{this.state.msg}</div>
        {/* 1.Approach */}
        {/*  <button onClick={this.EventClick.bind(this)}>Click</button> */}
        {/* 2.Approach */}
        {/* <button onClick={() => this.EventClick()}>Click</button> */}
        {/* 3.Approach
        <button onClick={this.EventClick}>Click</button> */}
        {/* 4.approach */}
        <button onClick={this.EventClick}>Click</button>
      </div>
    );
  }
}

export default EventBind;
