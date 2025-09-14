import React, { Component } from "react";
import Userdetailsnxtwave from "./Userdetailsnxtwave";
import "./usernxtwave.css";

const iniUserList = [
  {
    imgUrl: "https://assets.ccbp.in/frontend/react-js/esther-howard-img.png",
    name: "Bhavika",
    Skills: "React",
  },
  {
    imgUrl: "https://assets.ccbp.in/frontend/react-js/floyd-miles-img.png",
    name: "Vandana",
    Skills: "Food Science",
  },
  {
    imgUrl: "https://assets.ccbp.in/frontend/react-js/jacob-jones-img.png",
    name: "kavi",
    Skills: "Cyber Security",
  },
];

class NameListNxtwave extends Component {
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
  delete = (name) => {
    const { UserList } = this.state;
    const filterdata = UserList.filter((e) => e.name !== name);
    this.setState({
      UserList: filterdata,
    });
  };

  render() {
    const { searchInput, UserList } = this.state;
    const searchRes = UserList.filter((e) =>
      e.name.includes(this.state.searchInput)
    );
    const Userdetails = searchRes.map((each) => (
      <Userdetailsnxtwave pr={each} key={each.name} deleteuser={this.delete} />
    ));
    return (
      <div className="list-container">
        <h1 className="title">Users List</h1>
        <input type="search" value={searchInput} onChange={this.searchChange} />
        <ul>{Userdetails}</ul>
      </div>
    );
  }
}

export default NameListNxtwave;
