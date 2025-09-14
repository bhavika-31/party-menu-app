import React, { Component } from "react";

const inreviewsList = [
  {
    imgUrl: "https://assets.ccbp.in/frontend/react-js/wade-warren-img.png",
    username: "Wade Warren",
    companyName: "Rang",
    description:
      "The most important thing I learnt is that nothing is a failure, but what we learn from that is a rich and rewarding experience.",
  },
  {
    imgUrl: "https://assets.ccbp.in/frontend/react-js/adrian-williams-img.png",
    username: "Adrian Williams",
    companyName: "WheelO",
    description:
      "Coming to Startup School is the best thing that has happened to me. I wish every startup in the country should get this opportunity.",
  },
  {
    imgUrl: "https://assets.ccbp.in/frontend/react-js/sherry-jhonson-img.png",
    username: "Sherry Johnson",
    companyName: "MedX",
    description:
      "I am glad to have such experienced mentors guiding us in every step through out the 4 weeks. I have improved personally and developed many interpersonal skills.",
  },
  {
    imgUrl: "https://assets.ccbp.in/frontend/react-js/ronald-jones-img.png",
    username: "Ronald Jones",
    companyName: "Infinos Tech",
    description:
      "I am really loving the way how mentors are taking care of us, the way they are explaining big theories with lots of case studies and innovative methods.",
  },
];
class Appreview extends Component {
  constructor(props) {
    super(props);

    this.state = {
      reviewsList: inreviewsList,
      revId: 0,
    };
  }
  onClickLeftArrow = () => {
    const { reviewsList, revId } = this.state;
    if (revId > 0) {
      this.setState((prevState) => ({
        revId: prevState.revId - 1,
      }));
    }
  };
  onClickrigtArrow = () => {
    const { reviewsList, revId } = this.state;
    if (revId < reviewsList.length - 1) {
      this.setState((prevState) => ({
        revId: prevState.revId + 1,
      }));
    }
  };
  // getdata = (li) => {
  //   const { imgUrl, username, companyName, description } = li;
  //   return (
  //     <div>
  //       <img src={imgUrl} />
  //       <h1>{username}</h1>
  //       <p>{description}</p>
  //     </div>
  //   );
  // };
  render() {
    const { reviewsList, revId } = this.state;
    const list = reviewsList[revId];
    const { imgUrl, username, companyName, description } = list;
    // const profie = inreviewsList.map((each) => <img src={each.imgUrl} />);
    return (
      <div>
        <h1>Reviews</h1>
        <div>
          <button type="button" onClick={this.onClickLeftArrow}>
            <img
              src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
              alt="left arrow"
            />
          </button>
          {/* {this.getdata(list)} */}
          <div>
            <img src={imgUrl} />
            <h1>{username}</h1>
            <p>{description}</p>
          </div>
          <button type="button" onClick={this.onClickrigtArrow}>
            <img
              src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
              alt="left arrow"
            />
          </button>
        </div>
      </div>
    );
  }
}

export default Appreview;
