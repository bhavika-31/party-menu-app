import React, { Component } from "react";
import Tabs from "./Tabs";
import LanguageItem from "./LanguageItem";
const languageGreetingsList = [
  {
    id: "bfdf40eb-eec9-4a66-a493-752fe689f0d0",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/multilingual_greeting/english-greetings-img.png",
    buttonText: "English",
    imageAltText: "english",
  },
  {
    id: "0ceda891-2a0c-49e2-8c62-68e78180bac6",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/multilingual_greeting/tamil-greetings-img.png",
    buttonText: "Tamil",
    imageAltText: "tamil",
  },
  {
    id: "89537778-7a46-4c58-988c-0adc931d087c",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/multilingual_greeting/telugu-greetings-img.png",
    buttonText: "Telugu",
    imageAltText: "telugu",
  },
];
class GreetingMultilang extends Component {
  constructor(props) {
    super(props);

    this.state = {
      activeTabId: languageGreetingsList[0].id,
    };
  }
  getFilteredProjects = () => {
    const { activeTabId } = this.state;
    const filteredProjects = languageGreetingsList.filter(
      (each) => each.id === activeTabId
    );

    return filteredProjects;
  };
  clickTabItem = (value) => {
    this.setState({
      activeTabId: value,
    });
  };
  render() {
    const { activeTabId } = this.state;
    const filteredProjects = this.getFilteredProjects();
    return (
      <div>
        <div>
          <h1>Multilegual Languange</h1>
          <ul>
            {languageGreetingsList.map((each) => (
              <Tabs
                key={each.id}
                tabDetails={each}
                clickTabItem={this.clickTabItem}
                isActive={activeTabId === each.id}
              />
            ))}
          </ul>
          {filteredProjects.map((eachItem) => (
            <LanguageItem key={eachItem.id} languageDetails={eachItem} />
          ))}
        </div>
      </div>
    );
  }
}

export default GreetingMultilang;
