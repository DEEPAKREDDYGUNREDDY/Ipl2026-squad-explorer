
import {playersData} from '../data/playersdata'
import '../App.css'
import { useState } from 'react'




import { Link } from 'react-router-dom'
function Cricketers(){
    console.log(playersData)
    console.log(playersData[0])

    

    

    const battersData=playersData.filter((obj)=>obj.role==="BAT")
    const batters=battersData.sort((a, b) => a.name.localeCompare(b.name))
    const bowlersData=playersData.filter((obj)=>obj.role==="BOWL")
    const bowlers=bowlersData.sort((a, b) => a.name.localeCompare(b.name))
    const arData=playersData.filter((obj)=>obj.role==="AR")
    const allrounders=arData.sort((a, b) => a.name.localeCompare(b.name))

    const pd=playersData.sort((a, b) => a.name.localeCompare(b.name))

    const [playertype,setPlayerType]=useState("All")



    return(
        <div className="mainplayers">

        <div className="toppart">
            <h3>All Teams Players and Stats</h3>
            <p>Data of 110 current players in 2026. Each player stats their roles are defined.</p>
        </div>

        <div className="topplayercards">
            <div className='playerbutton'>

            
            <button onClick={()=>setPlayerType("All")}>All</button>
            <button onClick={()=>setPlayerType("BAT")}>Bat</button>
            <button onClick={()=>setPlayerType("AR")}>AR</button>
            <button onClick={()=>setPlayerType("BOWL")}>Bowl</button>
            </div>

            {playertype==="All" && pd.map((obj)=>(
                <div className="playercards">
                <h3>{obj.name}</h3>
                <h3>{obj.role}</h3>
                <img src={obj.logo}></img>
                <h3>{obj.teamname}</h3>
                <Link 
                to={'/cricketers/stats'}
                state={{player:obj}}
                className="viewstats-link" >view stats</Link>
                </div>
                
            ))}

            {playertype==="BAT" && batters.map((obj)=>(
                <div className="playercards">
                <h3>{obj.name}</h3>
                <h3>{obj.role}</h3>
                <img src={obj.logo}></img>
                <h3>{obj.teamname}</h3>
                <Link 
                to={'/cricketers/stats'}
                state={{player:obj}}
                className="viewstats-link" >view stats</Link>
                </div>
                
                
            ))}
            {playertype==="AR" && allrounders.map((obj)=>(
                <div className="playercards">
                <h3>{obj.name}</h3>
                <h3>{obj.role}</h3>
                <img src={obj.logo}></img>
                <h3>{obj.teamname}</h3>
                
                <Link 
                to={'/cricketers/stats'}
                state={{player:obj}}
                className="viewstats-link" >view stats</Link>
                </div>
               
                
            ))}
            {playertype==="BOWL" && bowlers.map((obj)=>(
                <div className="playercards">
                <h3>{obj.name}</h3>
                <h3>{obj.role}</h3>
                <img src={obj.logo}></img>
                <h3>{obj.teamname}</h3>
                
                <Link 
                to={'/cricketers/stats'}
                state={{player:obj}}
                className="viewstats-link" >view stats</Link>
                </div>
                
                
            ))}
            
        </div>

        </div>
    )
}
export default Cricketers