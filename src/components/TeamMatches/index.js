import {Component} from 'react'
import {PieChart, Pie, Legend, Cell, ResponsiveContainer} from 'recharts'
import {withRouter} from 'react-router-dom'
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
    count: 0,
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

  backclick = () => {
    const {history} = this.props
    history.push('/')
  }

  render() {
    const {
      banner,
      isLoader,
      backgroundcolor,
      latestMatchDetails,
      matchcard,
      count,
    } = this.state
    const wonCount = matchcard.filter(each => each.matchStatus === 'Won').length
    const lost = matchcard.filter(each => each.matchStatus === 'Lost').length
    const drawn = matchcard.filter(each => each.matchStatus === 'Drawn').length
    const data = [
      {count: wonCount, language: 'Won'},
      {count: lost, language: 'Lost'},
      {count: drawn, language: 'Drawn'},
    ]
    const {match} = this.props
    const {params} = match
    const {id} = params
    return isLoader ? (
      <div className={`backgroundteam ${id}`}>
        <Loader type="Oval" color="#ffffff" height={50} width={50} />
      </div>
    ) : (
      <div className={`backgroundteam ${backgroundcolor}`}>
        <button type="button" className="backbtn" onClick={this.backclick}>
          Back
        </button>
        <img className="teambanner" alt="team banner" src={banner} />
        <h1>Latest Matches</h1>
        <LatestMatch
          key={latestMatchDetails.competingTeam}
          elements={latestMatchDetails}
        />
        <ResponsiveContainer
          width="100%"
          className="backgroundteam"
          height={300}
        >
          <PieChart>
            <Pie
              cx="50%"
              cy="40%"
              data={data}
              startAngle={0}
              endAngle={360}
              innerRadius="40%"
              outerRadius="70%"
              dataKey="count"
            >
              <Cell name="Won" fill="#fecba6" />
              <Cell name="Lost" fill="#b3d23f" />
              <Cell name="Drawn" fill="#a44c9e" />
            </Pie>
            <Legend
              iconType="circle"
              layout="vertical"
              verticalAlign="middle"
              align="left"
            />
          </PieChart>
        </ResponsiveContainer>
        <ul className="matchcards">
          {matchcard.map(each => (
            <MatchCard key={each.id} elements={each} />
          ))}
        </ul>
      </div>
    )
  }
}

export default withRouter(TeamMatches)
