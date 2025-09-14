import { Link } from "react-router-dom";

//import './index.css'

const TeamCrad = (props) => {
  const { teamData } = props;

  if (!teamData || !teamData.id || !teamData.name || !teamData.teamImageUrl) {
    console.error("Invalid teamData: ", teamData); // Debugging log
    return null; // Prevent rendering invalid data
  }

  const { name, id, teamImageUrl } = teamData;

  return (
    <Link to={`/team-matches/${id}`} className="link-item">
      <li className="team-card">
        <img src={teamImageUrl} alt={name} className="team-logo" />
        <p className="team-name">{name}</p>
      </li>
    </Link>
  );
};

export default TeamCrad;
