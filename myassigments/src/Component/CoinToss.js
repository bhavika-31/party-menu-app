import React, { Component } from "react";
const head_im = "https://assets.ccbp.in/frontend/react-js/heads-img.png";
const Tail_im = "https://assets.ccbp.in/frontend/react-js/tails-img.png";

class CoinToss extends Component {
  constructor(props) {
    super(props);

    this.state = {
      tossResultImage: head_im,
      headsCount: 0,
      tailsCount: 0,
    };
  }
  tossim = () => {
    const { tossResultImage, headsCount, tailsCount } = this.state;
    const toss = Math.floor(Math.random() * 2);
    console.log(toss);
    let im = "";
    let h = headsCount;
    let t = tailsCount;
    if (toss === 0) {
      im = Tail_im;

      t = t + 1;
    } else {
      im = head_im;
      h = h + 1;
    }
    this.setState({
      tossResultImage: im,
      headsCount: h,
      tailsCount: t,
    });
  };

  render() {
    const { tossResultImage, headsCount, tailsCount } = this.state;
    const headto = headsCount + tailsCount;
    return (
      <div>
        <h1>Coin Toss Game</h1>
        <p>Heads (or) Tails</p>
        <img src={tossResultImage} />
        <button type="button" onClick={this.tossim}>
          Toss Coin
        </button>

        <p>Total:{headto}</p>
        <p>Head:{headsCount}</p>
        <p>tail:{tailsCount}</p>
      </div>
    );
  }
}

export default CoinToss;
