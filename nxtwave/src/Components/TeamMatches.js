import React, { Component } from "react";
import Loader from "react-loader-spinner";
import LatestMatch from "./LatestMatch";
import MatchCard from "./MatchCard";
class TeamMatches extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isLoading: true,
      recentMatchesData: {},
    };
  }
  componentDidMount() {
    this.getRecentMatches();
  }
  getFormattedObject = (data) => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    venue: data.venue,
    competingTeam: data.competing_team,
    competingTeamLogo: data.competing_team_logo,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  });
  getRecentMatches = async () => {
    console.log(this.props);

    const { match } = this.props;
    const { params } = match;
    const { id } = params;
    const response = await fetch("https://apis.ccbp.in/ipl/${id}");
    const data = await response.json();
    const updatedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: this.getFormattedObject(data.latest_match_details),
      recentMatches: data.recent_matches.map((each) =>
        this.getFormattedObject(each)
      ),
    };
    this.setState({
      recentMatchesData: updatedData,
      // isLoading:falsedatedData,
      isLoading: false,
    });
  };
  getTeamClassName = () => {
    const { match } = this.props;
    const { params } = match;
    const { id } = params;

    switch (id) {
      case "RCB":
        return "rcb";
      case "KKR":
        return "kkr";
      case "KXP":
        return "kxp";
      case "CSK":
        return "csk";
      case "RR":
        return "rr";
      case "MI":
        return "mi";
      case "SH":
        return "srh";
      case "DC":
        return "dc";
      default:
        return "";
    }
  };

  render() {
    const { recentMatchesData, isLoading } = this.state;
    const { teamBannerUrl, latestMatchDetails, recentMatches } =
      recentMatchesData;
    const className = `team-matches-route-container ${this.getTeamClassName()}`;
    return (
      <div className={className}>
        {isLoading ? (
          <div testid="loader" className="loader-container">
            <Loader type="Oval" color="#ffffff" height="50" />
          </div>
        ) : (
          <div className="team-matches-container">
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner"
            />
            <LatestMatch latestMatchData={latestMatchDetails} />
            <ul className="recent-matches-list">
              {recentMatches.map((recentMatch) => (
                <MatchCard matchData={recentMatch} key={recentMatch.id} />
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }
}

export default TeamMatches;
