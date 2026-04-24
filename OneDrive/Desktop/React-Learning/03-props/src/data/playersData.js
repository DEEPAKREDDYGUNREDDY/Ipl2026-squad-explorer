import {teamsData} from './teamsData'
export const playersData=teamsData.flatMap((team)=>(
        team.players.map((player)=>({
            ...player,
            teamname: team.name,
            logo: team.image

        })
           
    )

    ))