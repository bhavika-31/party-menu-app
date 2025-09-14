import React from "react";

function CartSummary({ subtotal, threshold }) {
  const remaining = threshold - subtotal;
  const progress = Math.min(100, (subtotal / threshold) * 100);

  return (
    <div className="summary">
      <p>
        <strong>Subtotal:</strong> ₹{subtotal}
      </p>
      {remaining > 0 ? (
        <p>Add ₹{remaining} more to get a FREE Wireless Mouse!</p>
      ) : (
        <p>You got a free Wireless Mouse!</p>
      )}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
}

export default CartSummary;
