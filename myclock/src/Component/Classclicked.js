import React, { Component } from "react";

class Classclicked extends Component {
  clicked() {
    console.log("Subscribed");
  }
  render() {
    return (
      <div>
        <button onClick={this.clicked()}>Subscribe</button>
      </div>
    );
  }
}
export default Classclicked;
