import React from 'react'
import { Link} from 'react-router-dom';
export const Teams = () => {
    var teams=[
        {teamID: 1,teamname: "CSK"},
        {teamID: 1,teamname: "RCB"},
        {teamID: 1,teamname: "SRH"},
        {teamID: 1,teamname: "KKR"},
        {teamID: 1,teamname: "DC"},
        {teamID: 1,teamname: "GT"},
        {teamID: 1,teamname: "RR"},
        {teamID: 1,teamname: "KLP"},
        {teamID: 1,teamname: "GG"},
        {teamID: 1,teamname: "SS"},
    ];
  return (
    <div style={{textAlign:"center"}}>
        <h1>Teams</h1>
        {
            teams.map((teams)=>{
                return<li>
                    <Link to={`/TeamDetails/${teams.teamname}`}>{teams.teamname}</Link>
                </li>
            })
        }
    </div>
  )
}
