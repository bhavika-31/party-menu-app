import React, { Component } from "react";
import "./cash.css";
import Denomintion from "./Denomintion";
const indenominationsList = [
  {
    id: 1,
    value: 50,
  },
  {
    id: 2,
    value: 100,
  },
  {
    id: 3,
    value: 200,
  },
  {
    id: 4,
    value: 500,
  },
];
class Cashwithdraw extends Component {
  constructor(props) {
    super(props);

    this.state = {
      amount: 2000,
      denominationsList: indenominationsList,
    };
  }
  fupdate = (value) => {
    this.setState((prevState) => ({
      amount: prevState.amount - value,
    }));
  };

  render() {
    const name = "Sara Willams";
    const inital = name.slice(0, 1);
    //const { denominationsList } = this.props;
    const { amount, denominationsList } = this.state;
    const updateam = denominationsList.map((each) => (
      <Denomintion am={each} id={each.id} updatedam={this.fupdate} />
    ));
    return (
      <div className="app-con">
        <div>
          <div className="personal-det">
            <div>
              <p>{inital}</p>
            </div>
            <h1>{name}</h1>
          </div>
          <p>Your Balance</p>
          <p>{amount}</p>
          <p>Withdraw</p>
          <p>Choose Sum in Rupees</p>
          <ul>{updateam}</ul>
        </div>
      </div>
    );
  }
}

export default Cashwithdraw;
