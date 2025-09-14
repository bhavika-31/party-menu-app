import React, { Component } from "react";
import "./contact.css";
import Listcon from "./Listcon";
import { v4 as uuidv4 } from "uuid";

const initialContactsList = [
  {
    // id: 1,
    id: uuidv4(),
    name: "Ram",
    mobileNo: 9999988888,
    isFavorite: false,
  },
  {
    id: uuidv4(),
    name: "Pavan",
    mobileNo: 8888866666,
    isFavorite: true,
  },
  {
    id: uuidv4(),
    name: "Nikhil",
    mobileNo: 9999955555,
    isFavorite: false,
  },
];
class ContactsItem extends Component {
  constructor(props) {
    super(props);

    this.state = {
      ContactsList: initialContactsList,
      name: "",
      mobileNo: "",
    };
  }
  onChangeName = (event) => {
    this.setState({
      name: event.target.value,
    });
  };
  onChangeMobileNo = (event) => {
    this.setState({
      mobileNo: event.target.value,
    });
  };
  onAddContact = (event) => {
    event.preventDefault();
    const { name, mobileNo } = this.state;
    const newContact = {
      id: uuidv4(),
      name,
      mobileNo,
      isFavorite: false,
    };
    this.setState((prevState) => ({
      ContactsList: [...prevState.ContactsList, newContact],
      name: "",
      mobileNo: "",
    }));
  };
  toggleisFav = (id) => {
    this.setState((prevState) => ({
      ContactsList: prevState.ContactsList.map((each) => {
        if (id === each.id) {
          return { ...each, isFavorite: !each.isFavorite };
        }
        return each;
      }),
    }));
  };
  render() {
    const { ContactsList, name, mobileNo } = this.state;
    const item = ContactsList.map((each) => (
      <Listcon conDetails={each} key={each.id} toggleisFav={this.toggleisFav} />
    ));
    return (
      <div className="app-container">
        <div className="responsive-container">
          <h1 className="heading">Contacts</h1>
          <form className="contact-form-container" onSubmit={this.onAddContact}>
            <input
              value={name}
              onChange={this.onChangeName}
              className="input"
              placeholder="Name"
            />
            <input
              className="input"
              value={mobileNo}
              onChange={this.onChangeMobileNo}
              placeholder="Mobile Number"
            />
            <button type="submit" className="button">
              Add Contact
            </button>
          </form>
          <ul className="contacts-table">
            <li className="table-header">
              <p className="table-header-cell name-column">Name</p>
              <hr className="separator" />
              <p className="table-header-cell">Mobile Number</p>
            </li>
            {item}
          </ul>
        </div>
      </div>
    );
  }
}

export default ContactsItem;
