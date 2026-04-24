import '../App.css'
function playercard(props){

    console.log(props.player.name)
    console.log(props.player.stats)

    



    return(

        <div className="playerparent">
            <div className="playerintro">
                <button onClick={props.goback}>Back</button>
                <img src={props.player.image} />
                <h3>{props.player.name}</h3>
                <h3>{props.player.role}</h3>


            </div>
            {props.player.role==='BAT' &&(
            <div className="pc-stats pc-batter">
                <div>
                    <h3>Matches</h3>
                    <h3>{props.player.stats.matches}</h3>

                </div>
                <div>
                    <h3>Runs</h3>
                    <h3>{props.player.stats.runs}</h3>

                </div>
                <div>
                    <h3>StrikeRate</h3>
                    <h3>{props.player.stats.strikeRate}</h3>
                </div>
                <div>
                    <h3>50s</h3>
                    <h3>{props.player.stats.fifties}</h3>

                </div>
                <div>
                    <h3>100s</h3>
                    <h3>{props.player.stats.hundreds}</h3>
                </div>

            </div>)}



            {props.player.role==='AR' &&(
            <div className="pc-stats pc-allrounder">
                <div>
                    <h3>Matches</h3>
                    <h3>{props.player.stats.matches}</h3>

                </div>
                <div>
                    <h3>Runs</h3>
                    <h3>{props.player.stats.runs}</h3>

                </div>
                <div>
                    <h3>StrikeRate</h3>
                    <h3>{props.player.stats.strikeRate}</h3>
                </div>
                <div>
                    <h3>50s</h3>
                    <h3>{props.player.stats.fifties}</h3>

                </div>
                <div>
                    <h3>100s</h3>
                    <h3>{props.player.stats.hundreds}</h3>
                </div>
                <div>
                    <h3>Wickets</h3>
                    <h3>{props.player.stats.wickets}</h3>
                </div>
                <div>
                    <h3>Economy</h3>
                    <h3>{props.player.stats.economy}</h3>
                </div>

            </div>)}

            {props.player.role==='BOWL' &&(
            <div className="pc-stats pc-bowler">
                <div>
                    <h3>Matches</h3>
                    <h3>{props.player.stats.matches}</h3>

                </div>
                <div>
                    <h3>Wickets</h3>
                    <h3>{props.player.stats.wickets}</h3>
                </div>
                <div>
                    <h3>Economy</h3>
                    <h3>{props.player.stats.economy}</h3>
                </div>
                

            </div>)}
           
           

            
            

               

    


        </div>
    )
    

}

export default playercard