import './index.css'

const LatestMatch = props => {
  const {elements} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    id,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    matchStatus,
  } = elements
  return (
    <div className="latestmatchbg">
      <div className="venuedetails">
        <p className="competingTeam">{competingTeam}</p>
        <p className="date">{date}</p>
        <p className="venue">{venue}</p>
        <p className="venue">{result}</p>
      </div>
      <div className="img">
        <img
          className="competingTeamLogo"
          alt={`latest match ${competingTeam}`}
          src={competingTeamLogo}
        />
      </div>
      <div className="Inningsdetails">
        <p className="toptext">First Innings</p>
        <p className="bottomtext">{firstInnings}</p>
        <p className="toptext">Second Innings</p>
        <p className="bottomtext">{secondInnings}</p>
        <p className="toptext">Man Of The Match</p>
        <p className="bottomtext">{manOfTheMatch}</p>
        <p className="toptext">Umpires</p>
        <p className="bottomtext">{umpires}</p>
      </div>
    </div>
  )
}
export default LatestMatch
