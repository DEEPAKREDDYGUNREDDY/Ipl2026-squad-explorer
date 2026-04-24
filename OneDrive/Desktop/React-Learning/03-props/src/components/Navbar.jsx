import '../App.css'
import { Link } from 'react-router-dom'
function Navbar(){

    



    return(
        <div className="navbar">
        <div className="logotitle">
            <img src="https://documents.iplt20.com//ipl/assets/images/ipl-logo-new-old.png"></img>
            <h1>IPL 2026</h1>
            
        </div>
        <div className="pages">
            <Link to="/">Home</Link>
            <Link to="/teams">Teams</Link>
            <Link to="/cricketers">Cricketers</Link>
            <Link to="/about">About</Link>
        </div>
        
        </div>
        
        
        
    )

}


export default Navbar
