import React, { Component } from "react";
import Loader from "react-loader-spinner";
import CryptocurrencyList from "./CryptocurrencyList";
import "./crypto.css";
class CryptocurrencyTracker extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isLoading: true,
      cryptocurrenciesData: [],
    };
  }
  componentDidMount() {
    this.getCryptocurrencies();
  }
  getCryptocurrencies = async () => {
    const response = await fetch(
      "https://apis.ccbp.in/crypto-currency-converter"
    );
    const data = await response.json();
    const updatedData = data.map((each) => ({
      id: each.id,
      currencyLogoUrl: each.currency_logo,
      currencyName: each.currency_name,
      usdValue: each.usd_value,
      euroValue: each.euro_value,
    }));
    this.setState({
      cryptocurrenciesData: updatedData,
      isLoading: false,
    });
  };

  render() {
    const { isLoading, cryptocurrenciesData } = this.state;
    return (
      <div className="app-container">
        {isLoading ? (
          <Loader type="Rings" color="#ffffff" height={80} width={80} />
        ) : (
          <CryptocurrencyList cryptocurrenciesData={cryptocurrenciesData} />
        )}
      </div>
    );
  }
}

export default CryptocurrencyTracker;
