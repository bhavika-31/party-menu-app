import React, { Component } from "react";

class UserGreeting extends Component {
  constructor(props) {
    super(props);

    this.state = {
      islogin: true,
    };
  }

  render() {
    // 1.Approach
    // if (this.state.islogin) {
    //   return <h1>Welcome Bhavika</h1>;
    // } else {
    //   return <div>Welcome Guest</div>;
    // }
    // 2.Element Approach
    // let message;
    // if (this.state.islogin) {
    //   message = <h1>Wecome Bhavika</h1>;
    // } else {
    //   message = <h1>Welcome Guest</h1>;
    // }
    // return <>{message}</>;
    // 3.Ternary Oper
    // return this.state.islogin ? <h1>Welcome Nan</h1> : <h1>login</h1>;
    // 4.Short /</Circuit>
    return this.state.islogin && <h1>Hii EveryOne</h1>;
  }
}

export default UserGreeting;
