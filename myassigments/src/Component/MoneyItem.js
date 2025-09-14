import React from "react";

function MoneyItem(props) {
  const { moneyDetails, deleteTransaction } = props;
  const { id, title, amount, type } = moneyDetails;
  const onDeleteTransaction = () => {
    deleteTransaction(id);
  };
  return (
    <li>
      <p>{title}</p>
      <p>Rs {amount}</p>
      <p>{type}</p>
      <div className="delete-container">
        <button
          className="delete-button"
          type="button"
          onClick={onDeleteTransaction}
          data-testid="delete"
        >
          <img
            className="delete-img"
            src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
            alt="delete"
          />
        </button>
      </div>
    </li>
  );
}

export default MoneyItem;
