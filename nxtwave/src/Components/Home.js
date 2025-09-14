import { Component } from "react";

import Loader from "react-loader-spinner";

import TeamCrad from "./TeamCrad";

import "./IPL.css";

class Home extends Component {
  state = {
    isLoading: true,
    teamsList: [],
  };

  componentDidMount() {
    this.getTeams();
  }

  // GETTING ALL THE TEAMS

  getTeams = async () => {
    const response = await fetch("https://apis.ccbp.in/ipl");
    const data = await response.json();
    console.log("API Response: ", data);
    const updatedData = data.teams.map((eachTeam) => ({
      name: eachTeam.name,
      id: eachTeam.id,
      teamImageUrl: eachTeam.team_image_url,
    }));
    console.log("Mapped Data: ", updatedData);
    this.setState({ teamsList: updatedData, isLoading: false });
  };

  // RENDERING TEAMS FROM TEAMCARD

  renderingTeams = () => {
    const { teamsList } = this.state;

    // Filter out invalid teams
    const validTeamsList = teamsList.filter(
      (team) => team && team.id && team.name && team.teamImageUrl
    );

    console.log("Filtered Teams List: ", validTeamsList); // Debugging log

    return (
      <ul className="teams-list">
        {validTeamsList.map((eachTeam) => (
          <TeamCrad key={eachTeam.id} teamData={eachTeam} />
        ))}
      </ul>
    );
  };

  // LOADER

  renderLoader = () => (
    // eslint-disable-next-line react/no-unknown-property
    <div testid="loader" className="loader-container">
      <Loader type="Oval" color="#ffffff" height="50" />
    </div>
  );

  render() {
    const { isLoading } = this.state;

    return (
      <div className="home-route-container">
        <div className="teams-list-container">
          <div className="ipl-dashboard-heading-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
              alt="ipl logo"
              className="ipl-logo"
            />
            <h1 className="ipl-dashboard-heading">IPL Dashboard</h1>
          </div>
          {isLoading ? this.renderLoader() : this.renderingTeams()}
        </div>
      </div>
    );
  }
}

export default Home;
