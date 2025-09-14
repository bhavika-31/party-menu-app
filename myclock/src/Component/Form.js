import React, { Component } from "react";

class Form extends Component {
  constructor(props) {
    super(props);

    this.state = {
      username: "",
      comments: "",
      skills: "react",
    };
  }
  changeUser = (event) => {
    this.setState({
      username: event.target.value,
    });
  };
  changeComm = (event) => {
    this.setState({
      comments: event.target.value,
    });
  };
  chnageSkill = (event) => {
    this.setState({
      skills: event.target.value,
    });
  };
  submitvalue = (event) => {
    alert(`${this.state.username} ${this.state.comments} ${this.state.skills}`);
    event.preventDefault();
  };

  render() {
    const { username, comments, skills } = this.state;
    return (
      <form onSubmit={this.submitvalue}>
        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={this.changeUser}
          ></input>
        </div>
        <div>
          <label>Comments</label>
          <textarea
            type="textarea"
            value={comments}
            onChange={this.changeComm}
          ></textarea>
        </div>
        <div>
          <label>Skills</label>
          <select value={skills} onChange={this.chnageSkill}>
            <option value="react">React</option>
            <option value="Angular">ang</option>
            <option value="Mango">Mango </option>
          </select>
        </div>
        <button type="submit">Submit</button>
      </form>
    );
  }
}

export default Form;
