import '../App.css'
import Playercard from './playercard'
import { useState } from 'react'

function playing11(props){

    const[selectedplayer,setSelectedPlayer]=useState(null)

    const batter=props.team.players.filter((obj)=>(
                obj.role==='BAT'
            ))
    const allrounder=props.team.players.filter((obj)=>(
                obj.role==='AR'
            ))
    const bowler=props.team.players.filter((obj)=>(
                obj.role==='BOWL'
            ))

    




    //const players = [props.team.p1, props.team.p2, props.team.p3, props.team.p4,props.team.p5, props.team.p6, props.team.p7, props.team.p8,props.team.p9, props.team.p10, props.team.p11]
    
    return (



    <>
        
    <div className="playing11">
      <button className="back-btn" onClick={props.onBack}>← Back to Teams</button>

      <div className="playing11-header">
        <img src={props.team.image} alt={props.team.name} />
        <div>
          <h1>{props.team.name}</h1>
          <h2>{props.team.capital}</h2>
        </div>
      </div>


     <div className="players-grid">
        <div className="Batters">
            <h3>Batters</h3>
            {batter.map((obj)=>(
                <h3 onClick={()=>setSelectedPlayer(obj)} style={{cursor:'pointer'}}>
                    {obj.name}
                    
                </h3>
                
            ))}
            
            
        </div>
        <div className="allrounders">
            <h3>All Rounders</h3>
            {allrounder.map((obj)=>(
                <h3 onClick={()=>setSelectedPlayer(obj)} style={{cursor:'pointer'}}>
                    {obj.name}
                </h3>

            ))}

        </div>
        <div className="Bowlers">
            <h3>Bowlers</h3>
            {bowler.map((obj)=>(
                <h3 onClick={()=>setSelectedPlayer(obj)} style={{cursor:'pointer'}}>
                    {obj.name}
                </h3>

            ))}

        </div>

      </div>
    </div>
    
    {selectedplayer && (<Playercard player={selectedplayer} goback={()=>setSelectedPlayer(null)} />)}
    
    </>

  )
}
        
    
        

          

            
            

            
        
 

export default playing11
