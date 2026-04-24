
import { useLocation } from "react-router-dom"

import { useNavigate } from "react-router-dom"

import'../App.css'
function stats(){

    const redirect=useNavigate()


    const location=useLocation()
    const player = location.state?.player

    console.log(player)



    const avg=player.stats.runs/player.stats.matches
    const batavg=Math.round(avg)


    const bavg=player.stats.wickets/player.stats.matches
    const bowlavg=Math.round(bavg)

    const m=player.stats.fifties+player.stats.hundreds

    if(player.role==="BAT"){
        return (
            <div className="batstats">
            <button 
            className="back-btn" 
            onClick={()=>redirect("/cricketers")}
             >Back to Cricketers</button>

            <div className="top">
                <img src={player.logo}></img>
                
                <div className="top-info">
                    <h3>{player.role}</h3>
                    <h3>{player.name}</h3>
                    <h3>{player.teamname}</h3>

                </div>
               
                

            </div>
            <div className='mid'>
                <div className="m1">
                    <h3>Career Runs</h3>
                    <h3>{player.stats.runs}</h3>

                </div>
                <div className="m2">
                    <h3>Strike Rate</h3>
                    <h3>{player.stats.strikeRate}</h3>

                </div>
                <div className="m3">
                    <h3>Mile Stones</h3>
                    <h3>{player.stats.fifties} | {player.stats.hundreds}</h3>

                </div>
                
                
                

            </div>

            <div className="bottom">
                <h3>Performance Summary</h3>
                <div className="bottomtags">
                    <div className="b1">
                        <h3>Matches</h3>
                        <h3>{player.stats.matches}</h3>

                    </div>
                    <div className="b2">
                        <h3>Runs</h3>
                        <h3>{player.stats.runs}</h3>

                    </div>
                    <div className="b3">
                        <h3>Avg/Match</h3>
                        <h3>{batavg}</h3>

                    </div>
                    <div className="b4">
                        <h3>50s+100s</h3>
                        <h3>{m}</h3>
                    

                    </div>
                    

                </div>

            </div>

            
            
        </div>
        )
    }
    if(player.role==="AR"){
        return (
            <div className="arstats">
            <button 
            className="back-btn" 
            onClick={()=>redirect("/cricketers")}
             >Back to Cricketers</button>

            <div className="top">
                <img src={player.logo}></img>
                
                <div className="top-info">
                    <h3>{player.role}</h3>
                    <h3>{player.name}</h3>
                    <h3>{player.teamname}</h3>

                </div>
               
                

            </div>
            <div className='mid'>
                <div className="m1">
                    <h3>Career Runs</h3>
                    <h3>{player.stats.runs}</h3>

                </div>
                <div className="m2">
                    <h3>Wickets</h3>
                    <h3>{player.stats.wickets}</h3>

                </div>
                <div className="m3">
                    <h3>Avg/Match</h3>
                    <h3>{batavg}</h3>
                </div>
                
                
            </div>

            <div className="bottom">
                <h3>Performance Summary</h3>
                <div className="bottomtags">
                    <div className="b1">
                        <h3>Matches</h3>
                        <h3>{player.stats.matches}</h3>

                    </div>
                    <div className="b2">
                        <h3>strikeRate</h3>
                        <h3>{player.stats.strikeRate}</h3>

                    </div>
                    <div className="b3">
                        <h3>Economy</h3>
                        <h3>{player.stats.economy}</h3>

                        

                    </div>
                    <div className="b4">

                        <h3>Mile Stones 50s|100s</h3>
                        <h3>{player.stats.fifties} | {player.stats.hundreds}</h3>
                    

                    </div>
                    

                </div>

            </div>

            
            
        </div>
        )
    }
    if(player.role==="BOWL"){
        return (
            <div className="bowlstats">
            <button 
            className="back-btn" 
            onClick={()=>redirect("/cricketers")}
             >Back to Cricketers</button>

            <div className="top">
                <img src={player.logo}></img>
                
                <div className="top-info">
                    <h3>{player.role}</h3>
                    <h3>{player.name}</h3>
                    <h3>{player.teamname}</h3>

                </div>
               
                

            </div>
            <div className='mid'>
                <div className="m1">
                    <h3>Wickets</h3>
                    <h3>{player.stats.wickets}</h3>

                </div>
                <div className="m2">
                    <h3>Economy</h3>
                    <h3>{player.stats.economy}</h3>

                </div>
                <div className="m3">
                    <h3>Strikerate</h3>
                    <h3>{player.stats.strikeRate}</h3>

                </div>
                
                
                

            </div>

            <div className="bottom">
                <h3>Performance Summary</h3>
                <div className="bottomtags">
                    <div className="b1">
                        <h3>Matches</h3>
                        <h3>{player.stats.matches}</h3>

                    </div>
                    <div className="b2">
                        <h3>Wickets</h3>
                        <h3>{player.stats.wickets}</h3>

                    </div>
                    <div className="b3">
                        <h3>Wickets/Match</h3>
                        <h3>{bowlavg}</h3>

                    </div>
                    <div className="b4">
                        <h3>Economy</h3>
                        <h3>{player.stats.economy}</h3>
                    

                    </div>
                    

                </div>

            </div>

            
            
        </div>
        )
    }


}
export default stats