import './index.css'

const MatchCard = props => {
  const {elements} = props
  const {result, competingTeam, competingTeamLogo, matchStatus} = elements
  const matchresult = matchStatus === 'Lost' ? 'Lost' : 'Won'
  return (
    <li className="matchcard">
      <img
        className="matchcardlogo"
        alt={`competing team ${competingTeam}`}
        src={competingTeamLogo}
      />
      <p>{competingTeam}</p>
      <p>{result}</p>
      <p className={matchresult}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
