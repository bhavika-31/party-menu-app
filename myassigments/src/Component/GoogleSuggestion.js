import React, { Component } from "react";
// import Suggestionsearchlist from "./Suggestionsearchlist";
import Suggestionsearchlist from "./Suggestionsearchlist";
import "./google.css";

const iniUserList = [
  {
    id: 1,
    suggestion: "Price Of Gold",
  },
  {
    id: 2,
    suggestion: "Price Of Gold Today",
  },
  {
    id: 3,
    suggestion: "Ind vs Aus Test Match BGT",
  },
  {
    id: 4,
    suggestion: "WTC Qualification Table",
  },
  {
    id: 5,
    suggestion: "Champoins Trophy",
  },
];

class GoogleSuggestion extends Component {
  constructor(props) {
    super(props);

    this.state = {
      searchInput: "",
      UserList: iniUserList,
    };
  }
  searchChange = (event) => {
    this.setState({
      searchInput: event.target.value,
    });
  };
  delete = (suggestion) => {
    this.setState({
      searchInput: suggestion,
    });
  };

  render() {
    const { searchInput, UserList } = this.state;
    console.log(searchInput);
    console.log(UserList);
    const searchRes = UserList.filter((e) =>
      e.suggestion.toLocaleLowerCase().includes(searchInput.toLocaleLowerCase())
    );
    const Userdetails = searchRes.map((each) => (
      <Suggestionsearchlist pr={each} key={each.id} deleteuser={this.delete} />
    ));

    return (
      <div className="app-container">
        <div className="google-suggestions-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
            alt="google logo"
            className="google-logo"
          />
          <div className="search-input-suggestions-container">
            <div className="search-input-container">
              <img
                alt="search icon"
                className="search-icon"
                src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
              />
              <input
                type="search"
                className="search-input"
                placeholder="Search Google"
                onChange={this.searchChange}
                value={searchInput}
              />
            </div>
            <ul>{Userdetails}</ul>
          </div>
        </div>
      </div>
    );
  }
}

export default GoogleSuggestion;
