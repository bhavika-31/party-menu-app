import React, { Component } from "react";
import ChildCompoent from "./ChildCompoent";

class ParentCompoenet extends Component {
  constructor(props) {
    super(props);

    this.state = {
      msg: "Everyone",
    };
    this.greeting = this.greeting.bind(this);
  }
  greeting(hero) {
    alert(`Hello ${this.state.msg},from ${hero}`);
  }

  render() {
    return (
      <div>
        <ChildCompoent EventGreet={this.greeting} />
      </div>
    );
  }
}

export default ParentCompoenet;
