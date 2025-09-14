import React, { Component } from "react";
import { v4 as uuidv4 } from "uuid";
const colorList = ["yellow", "green", "orange", "brown", "blue"];

export class PasswordManage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isTrue: false,
      latestList: [],
      website: "",
      username: "",
      password: "",
      isShow: false,
    };
  }
  onwebsite = (event) => {
    this.setState({
      website: event.target.value,
    });
  };
  onusername = (event) => {
    this.setState({
      username: event.target.value,
    });
  };
  onpassword = (event) => {
    this.setState({
      password: event.target.value,
    });
  };
  onformsubmit = (event) => {
    event.preventDefault();
    const { username, website, password } = this.state;
    const initial = website.slice(0, 1).toUpperCase();
    const classValue = colorList[Math.floor(Math.random() * 5)];
    const newValues = {
      id: uuidv4(),
      initialValue: initial,
      websiteName: website,
      userName: username,
      Password: password,
      classAdd: classValue,
    };
    this.setState((prevState) => ({
      latestList: [...prevState.latestList, newValues],
      website: "",
      username: "",
      password: "",
      isTrue: true,
      searchInput: "",
    }));
  };
  onSearch = (event) => {
    this.setState({
      searchInput: event.target.value,
    });
  };
  showPassword = (event) => {
    if (event.target.checked) {
      this.setState({ isTrue: true });
    } else {
      this.setState({ isTrue: false });
    }
  };
  deleteItem = (id) => {
    const { latestList } = this.state;
    const newList = latestList.filter((eachValue) => eachValue.id !== id);
    const caseOf = newList.length !== 0;
    this.setState({ latestList: newList, isTrue: caseOf });
  };

  render() {
    const { website, username, password, latestList, isShow, searchInput } =
      this.state;
    let { isTrue } = this.state;
    const newList = latestList.filter((eachValue) =>
      eachValue.websiteName.toLowerCase().includes(searchInput.toLowerCase())
    );
    if (newList.length === 0) {
      isTrue = false;
    } else {
      isTrue = true;
    }

    return (
      <div>
        <div>
          <form onSubmit={this.onformsubmit}>
            <h1>Add New Password</h1>
            <div>
              <img src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png" />
              <input
                placeholder="Enter Website"
                value={website}
                onChange={this.onwebsite}
              />
            </div>
            <div>
              <img src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png" />
              <input
                placeholder="Enter Username"
                value={username}
                onChange={this.onusername}
              />
            </div>
            <div>
              <img src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png" />
              <input
                placeholder="Enter Password"
                value={password}
                onChange={this.onpassword}
              />
            </div>
            <button type="submit">Add</button>
          </form>
        </div>
        <div>
          <div>
            <h1>Your Passwords</h1>
            <p className="colored-text">{newList.length}</p>
          </div>
          <div>
            <img src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png" />
            <input
              type="search"
              value={searchInput}
              placeholder="Search "
              onChnage={this.onSearch}
            />
          </div>
        </div>
        <hr />
        <div className="show-passwords">
          <input
            type="checkbox"
            className="check-box"
            id="check"
            onChange={this.showPassword}
          />
          <label htmlFor="check" className="label-password">
            Show Passwords
          </label>
        </div>
        {!isTrue && (
          <div className="empty-state">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              className="empty-image"
              alt="no passwords"
            />
            <p className="no-passwords">No Passwords</p>
          </div>
        )}
        {isTrue && (
          <ul className="result-container">
            {newList.map((eachValue) => (
              <li className="item-list" id={eachValue.id} key={eachValue.id}>
                <p className={`initial ${eachValue.classAdd}`}>
                  {eachValue.initialValue}
                </p>
                <div className="list-content">
                  <p className="website">{eachValue.websiteName}</p>
                  <p className="website">{eachValue.userName}</p>
                  {!isShow && (
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                      className="stars-image"
                      alt="stars"
                    />
                  )}
                  {isShow && <p className="website">{eachValue.Password}</p>}
                </div>
                <button
                  type="button"
                  className="del-btn"
                  onClick={() => this.deleteItem(eachValue.id)}
                  // eslint-disable-next-line react/no-unknown-property
                  testid="delete"
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                    className="del-image"
                    alt="delete"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

export default PasswordManage;
