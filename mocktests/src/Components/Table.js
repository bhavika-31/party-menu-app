import React, { Component } from "react";

class Table extends Component {
  constructor(props) {
    super(props);

    this.state = {
      text: "",
      btnClick: false,
    };
  }
  onBtn = () => {
    this.setState((prevState) => ({
      btnClick: !prevState.btnClick,
    }));
  };
  onTextChange = (event) => {
    this.setState({
      text: event.target.value,
    });
  };
  render() {
    const { text, btnClick } = this.state;
    const btntext = btnClick ? "Edit" : "Save";
    return (
      <div>
        <div>
          <h1>Editable text</h1>
          {btnClick ? (
            <p>{text}</p>
          ) : (
            <input type="text" value={text} onChange={this.onTextChange} />
          )}
          <div>
            <button type="submit" onClick={this.onBtn}>
              {btntext}
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default Table;
