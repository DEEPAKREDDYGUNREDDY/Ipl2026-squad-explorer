import '../App.css'
function cards(props){

    console.log(props);

    return (
        
        <div className="cards">
            <img src={props.image}></img>
            <h1>{props.name}</h1>
            <h2>{props.title}</h2>
            <button onClick={props.onSelect}>view team</button>
        </div>

    )
   

}
export default cards