import React, { Component } from "react";
import "./capital.css";

const countryAndCapitalsList = [
  {
    id: "NEW_DELHI",
    capitalDisplayText: "New Delhi",
    country: "India",
  },
  {
    id: "LONDON",
    capitalDisplayText: "London",
    country: "United Kingdom",
  },
  {
    id: "PARIS",
    capitalDisplayText: "Paris",
    country: "France",
  },
  {
    id: "KATHMANDU",
    capitalDisplayText: "Kathmandu",
    country: "Nepal",
  },
  {
    id: "HELSINKI",
    capitalDisplayText: "Helsinki",
    country: "Finland",
  },
];
class Capitals extends Component {
  constructor(props) {
    super(props);

    this.state = {
      coun: countryAndCapitalsList[0].id,
    };
  }
  counChange = (event) =>
    this.setState({
      coun: event.target.value,
    });
  updateCo = () => {
    const { coun } = this.state;
    const activeCountryAndCapital = countryAndCapitalsList.find(
      (each) => each.id == coun
    );
    return activeCountryAndCapital.country;
  };

  render() {
    const { coun } = this.state;
    const ans = this.updateCo(coun);
    // const { id, capitalDisplayText, country } = countryAndCapitalsList[coun];
    const op = countryAndCapitalsList.map((each) => (
      <option value={each.id} key={each.id}>
        {each.capitalDisplayText}
      </option>
    ));
    // const co = countryAndCapitalsList.map(each);

    return (
      <div>
        <div>
          <div>
            <h1>Countries and Capitals</h1>
            <div className="text">
              <select value={coun} onChange={this.counChange}>
                {/* <option value={capitalDisplayText}>{capitalDisplayText}</option> */}
                {op}
              </select>
              <p>is capital of which country?</p>
            </div>
            <h1>{ans}</h1>
          </div>
        </div>
      </div>
    );
  }
}

export default Capitals;
