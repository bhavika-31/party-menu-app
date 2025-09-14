import React, { Component } from "react";

import "./money.css";
import { v4 as uuidv4 } from "uuid";
import MoneyItem from "./MoneyItem";

const transactionTypeOptions = [
  {
    optionId: "INCOME",
    displayText: "Income",
  },
  {
    optionId: "EXPENSES",
    displayText: "Expenses",
  },
];

class Money extends Component {
  constructor(props) {
    super(props);

    this.state = {
      transList: [],
      titleInput: "",
      amountInput: "",
      selectDe: transactionTypeOptions[0].optionId,
    };
  }
  titleChange = (event) => {
    this.setState({
      titleInput: event.target.value,
    });
  };
  amountChange = (event) => {
    this.setState({
      amountInput: event.target.value,
    });
  };
  selectChange = (event) => {
    this.setState({
      selectDe: event.target.value,
    });
  };
  onsubmit = (event) => {
    event.preventDefault();
    const { titleInput, amountInput, selectDe } = this.state;
    const typeOption = transactionTypeOptions.find(
      (each) => each.optionId === selectDe
    );
    const { displayText } = typeOption;
    const newList = {
      id: uuidv4(),
      title: titleInput,
      amount: parseInt(amountInput),
      type: displayText,
    };
    this.setState((prevState) => ({
      transList: [...prevState.transList, newList],
      titleInput: "",
      amountInput: "",
      selectDe: transactionTypeOptions[0].optionId,
    }));
  };
  deleteTransaction = (id) => {
    const { transList } = this.state;
    const updateList = transList.filter((each) => each.id !== id);
    this.setState({
      transList: updateList,
    });
  };
  getExpenses = () => {
    const { transList } = this.state;
    let expensesAmount = 0;
    transList.forEach((each) => {
      if (each.type === transactionTypeOptions[1].displayText) {
        expensesAmount += transList.amount;
      }
    });
    return expensesAmount;
  };
  getIncome = () => {
    const { transList } = this.state;
    let incomeAmount = 0;
    transList.forEach((each) => {
      if (each.type === transactionTypeOptions[0].displayText) {
        incomeAmount += transList.amount;
      }
    });
    return incomeAmount;
  };
  getBalance = () => {
    const { transList } = this.state;
    let balanceAmount = 0;
    let incomeAmount = 0;
    let expensesAmount = 0;
    transList.forEach((each) => {
      if (each.type === transactionTypeOptions[0].displayText) {
        incomeAmount += transList.amount;
      } else {
        expensesAmount += transList.amount;
      }
    });
    balanceAmount = incomeAmount - expensesAmount;

    return balanceAmount;
  };

  render() {
    const { transList, titleInput, amountInput, selectDe } = this.state;
    const balanceAmount = this.getBalance();
    const incomeAmount = this.getIncome();
    const expensesAmount = this.getExpenses();
    return (
      <div>
        <div>
          <div>
            <h1>Hii,Bhavika</h1>
            <p>Wecome back to your money Manger</p>
          </div>
          <div className="img-con">
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
                alt="img"
              />
            </div>
            <div>
              <p>Your Balance</p>
              <p>Rs{balanceAmount}</p>
            </div>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
                alt="img"
              />
            </div>
            <div>
              <p>Your Income</p>
              <p>Rs{incomeAmount}</p>
            </div>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
                alt="img"
              />
            </div>
            <div>
              <p>Your Expenses</p>
              <p>Rs{expensesAmount}</p>
            </div>
          </div>
          <div>
            <form onSubmit={this.onsubmit}>
              <h1>Add Transaction</h1>
              <label>Title</label>
              <input
                value={titleInput}
                placeholder="TITLE"
                onChange={this.titleChange}
              />
              <label>Amount</label>
              <input
                value={amountInput}
                placeholder="AMOUNT"
                onChange={this.amountChange}
              />
              <label>TYPE</label>
              <select value={selectDe} onChange={this.selectChange}>
                {transactionTypeOptions.map((each) => (
                  <option value={each.selectDe} key={each.selectDe}>
                    {each.displayText}
                  </option>
                ))}
              </select>
              <button type="submit">Add</button>
            </form>
            <div>
              <h1>History</h1>
              <div>
                <ul>
                  <li>
                    <p>Title</p>
                    <p>Amount</p>
                    <p>Type</p>
                  </li>
                  {transactionTypeOptions.map((each) => (
                    <MoneyItem
                      moneyDetails={each}
                      key={each.optionId}
                      deleteTransaction={this.deleteTransaction}
                    />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Money;
