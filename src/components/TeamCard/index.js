import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {elements} = props
  const {name, id, teamImageUrl} = elements
  return (
    <li className="li">
      <Link to={`/team-matches/${id}`} className="linkteamcard teamcard">
        <img className="teamimg" alt={name} src={teamImageUrl} />
        <p>{name}</p>
      </Link>
    </li>
  )
}
export default TeamCard
