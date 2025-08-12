import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

class TeamMatches extends Component {
  state = {
    backgroundcolor: '',
    banner: '',
    isLoader: true,
    latestMatchDetails: {},
    matchcard: [],
  }

  componentDidMount() {
    this.getTeamDetailsList()
  }

  getTeamDetailsList = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const teambanner = data.team_banner_url
    const latestmatchdetails = {
      umpires: data.latest_match_details.umpires,
      result: data.latest_match_details.result,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
      id: data.latest_match_details.id,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      matchStatus: data.latest_match_details.match_status,
    }
    const matchcarddetails = data.recent_matches.map(each => ({
      umpires: each.umpires,
      result: each.result,
      manOfTheMatch: each.man_of_the_match,
      id: each.id,
      date: each.date,
      venue: each.venue,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      firstInnings: each.first_innings,
      secondInnings: each.second_innings,
      matchStatus: each.match_status,
    }))

    this.setState({
      isLoader: false,
      backgroundcolor: id,
      banner: teambanner,
      latestMatchDetails: latestmatchdetails,
      matchcard: matchcarddetails,
    })
  }

  render() {
    const {banner, isLoader, backgroundcolor, latestMatchDetails, matchcard} =
      this.state
    const {match} = this.props
    const {params} = match
    const {id} = params
    return isLoader ? (
      <div className={`backgroundteam ${id}`} testid="loader">
        <Loader type="Oval" color="#ffffff" height={50} width={50} />
      </div>
    ) : (
      <div className={`backgroundteam ${backgroundcolor}`}>
        <img className="teambanner" alt="team banner" src={banner} />
        <h1>Latest Matches</h1>
        <LatestMatch
          key={latestMatchDetails.competingTeam}
          elements={latestMatchDetails}
        />
        <ul className="matchcards">
          {matchcard.map(each => (
            <MatchCard key={each.competingTeam} elements={each} />
          ))}
        </ul>
      </div>
    )
  }
}

export default TeamMatches
