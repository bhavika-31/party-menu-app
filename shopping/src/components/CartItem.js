import React from "react";

function CartItems({ items, onUpdateQuantity, giftId }) {
  return (
    <div>
      {items.map((item) => (
        <div className="cart-item" key={item.id}>
          <div>
            <strong>{item.name}</strong>
            <p>
              ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
            </p>
          </div>
          {item.id !== giftId ? (
            <div className="qty-btns">
              <button
                className="btn red"
                onClick={() => onUpdateQuantity(item.id, -1)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                className="btn green"
                onClick={() => onUpdateQuantity(item.id, 1)}
              >
                +
              </button>
            </div>
          ) : (
            <div className="gift-label">FREE GIFT</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default CartItems;
