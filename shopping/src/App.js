import React, { Component } from "react";
import "./App.css";
import ProductList from "./components/ProductList";
import CartSummary from "./components/CartSummary";
import CartItems from "./components/CartItem";
import EmptyCart from "./components/EmptyCart";
import GiftMessage from "./components/GiftMessage";
import "./App.css";

const PRODUCTS = [
  { id: 1, name: "Laptop", price: 500 },
  { id: 2, name: "Smartphone", price: 300 },
  { id: 3, name: "Headphones", price: 100 },
  { id: 4, name: "Smartwatch", price: 150 },
];

const FREE_GIFT = { id: 99, name: "Wireless Mouse", price: 0 };
const THRESHOLD = 1000;

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cart: {},
      showGiftMessage: false,
    };
  }

  handleAddToCart = (product) => {
    const cart = { ...this.state.cart };
    if (cart[product.id]) {
      cart[product.id].quantity += 1;
    } else {
      cart[product.id] = { ...product, quantity: 1 };
    }

    this.updateCart(cart);
  };

  handleUpdateQuantity = (productId, delta) => {
    const cart = { ...this.state.cart };
    if (cart[productId]) {
      cart[productId].quantity += delta;
      if (cart[productId].quantity <= 0) {
        delete cart[productId];
      }
    }
    this.updateCart(cart);
  };

  getSubtotal(cart) {
    return Object.values(cart).reduce(
      (sum, item) =>
        item.id !== FREE_GIFT.id ? sum + item.price * item.quantity : sum,
      0
    );
  }

  updateCart(cart) {
    const subtotal = this.getSubtotal(cart);

    if (subtotal >= THRESHOLD && !cart[FREE_GIFT.id]) {
      cart[FREE_GIFT.id] = { ...FREE_GIFT, quantity: 1 };
      this.setState({ showGiftMessage: true });
      setTimeout(() => this.setState({ showGiftMessage: false }), 3000);
    }

    if (subtotal < THRESHOLD && cart[FREE_GIFT.id]) {
      delete cart[FREE_GIFT.id];
    }

    this.setState({ cart });
  }

  render() {
    const { cart, showGiftMessage } = this.state;
    const cartItems = Object.values(cart);
    const subtotal = this.getSubtotal(cart);

    return (
      <div className="app-container">
        <h1>Shopping Cart</h1>

        <ProductList products={PRODUCTS} onAdd={this.handleAddToCart} />

        <div className="cart-container">
          <h2>Cart Summary</h2>
          <CartSummary subtotal={subtotal} threshold={THRESHOLD} />

          {showGiftMessage && <GiftMessage />}

          <h3>Cart Items</h3>
          {cartItems.length === 0 ? (
            <EmptyCart />
          ) : (
            <CartItems
              items={cartItems}
              onUpdateQuantity={this.handleUpdateQuantity}
              giftId={FREE_GIFT.id}
            />
          )}
        </div>
      </div>
    );
  }
}

export default App;
