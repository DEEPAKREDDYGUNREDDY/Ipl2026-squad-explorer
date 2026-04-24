
import '../App.css'
function Home(){


  
  const iplChampions = [

  {
    year: 2025,
    champion: "Royal Challengers Bengaluru",
    shortName: "RCB",
    captain: "Rajat Patidar",
    logo: "https://documents.iplt20.com/ipl/RCB/Logos/Logooutline/RCBoutline.png"
  },
  {
    year: 2024,
    champion: "Kolkata Knight Riders",
    shortName: "KKR",
    captain: "Shreyas Iyer",
    logo: "https://documents.iplt20.com/ipl/KKR/Logos/Logooutline/KKRoutline.png"
  },
  {
    year: 2023,
    champion: "Chennai Super Kings",
    shortName: "CSK",
    captain: "MS Dhoni",
    logo: "https://documents.iplt20.com/ipl/CSK/Logos/Logooutline/CSKoutline.png"
  },
  {
    year: 2022,
    champion: "Gujarat Titans",
    shortName: "GT",
    captain: "Hardik Pandya",
    logo: "https://documents.iplt20.com/ipl/GT/Logos/Logooutline/GToutline.png"
  },
  {
    year: 2021,
    champion: "Chennai Super Kings",
    shortName: "CSK",
    captain: "MS Dhoni",
    logo: "https://documents.iplt20.com/ipl/CSK/Logos/Logooutline/CSKoutline.png"
  },
  {
    year: 2020,
    champion: "Mumbai Indians",
    shortName: "MI",
    captain: "Rohit Sharma",
    logo: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png"
  },
  {
    year: 2019,
    champion: "Mumbai Indians",
    shortName: "MI",
    captain: "Rohit Sharma",
    logo: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png"
  },
  {
    year: 2018,
    champion: "Chennai Super Kings",
    shortName: "CSK",
    captain: "MS Dhoni",
    logo: "https://documents.iplt20.com/ipl/CSK/Logos/Logooutline/CSKoutline.png"
  },
  {
    year: 2017,
    champion: "Mumbai Indians",
    shortName: "MI",
    captain: "Rohit Sharma",
    logo: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png"
  },
  {
    year: 2016,
    champion: "Sunrisers Hyderabad",
    shortName: "SRH",
    captain: "David Warner",
    logo: "https://documents.iplt20.com/ipl/SRH/Logos/Logooutline/SRHoutline.png"
  },
  {
    year: 2015,
    champion: "Mumbai Indians",
    shortName: "MI",
    captain: "Rohit Sharma",
    logo: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png"
  },
  {
    year: 2014,
    champion: "Kolkata Knight Riders",
    shortName: "KKR",
    captain: "Gautam Gambhir",
    logo: "https://documents.iplt20.com/ipl/KKR/Logos/Logooutline/KKRoutline.png"
  },
  {
    year: 2013,
    champion: "Mumbai Indians",
    shortName: "MI",
    captain: "Rohit Sharma",
    logo: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png"
  },
  {
    year: 2012,
    champion: "Kolkata Knight Riders",
    shortName: "KKR",
    captain: "Gautam Gambhir",
    logo: "https://documents.iplt20.com/ipl/KKR/Logos/Logooutline/KKRoutline.png"
  },
  {
    year: 2011,
    champion: "Chennai Super Kings",
    shortName: "CSK",
    captain: "MS Dhoni",
    logo: "https://documents.iplt20.com/ipl/CSK/Logos/Logooutline/CSKoutline.png"
  },
  {
    year: 2010,
    champion: "Chennai Super Kings",
    shortName: "CSK",
    captain: "MS Dhoni",
    logo: "https://documents.iplt20.com/ipl/CSK/Logos/Logooutline/CSKoutline.png"
  },
  {
    year: 2009,
    champion: "Deccan Chargers",
    shortName: "DC",
    captain: "Adam Gilchrist",
    logo: "https://upload.wikimedia.org/wikipedia/en/5/50/Deccan_Chargers_Logo.svg"
  },
  {
    year: 2008,
    champion: "Rajasthan Royals",
    shortName: "RR",
    captain: "Shane Warne",
    logo: "https://documents.iplt20.com/ipl/RR/Logos/Logooutline/RRoutline.png"
  }
]


    return(
    <>
    <div className="herobanner">
      <h3>IPL 2026 . SEASON 19 . MAR 27-MAY25 </h3>
      <h3>Every Team. Every Player. One Hub</h3>
      <p>The complete guide to the 2026 Indian Premier League — 110 players, 10 franchises, 18 years of history.</p>

    </div>
    <div className="recentchampions">
      <h3>Recent Champions</h3>
      <div className="champions-scroll">
        {iplChampions.map((ele)=>(
          
          <div className="winner">
            <h3>{ele.year}</h3>
            <img src={ele.logo}></img>
            <h3>{ele.shortName}</h3>
            <h3>{ele.captain}</h3>
          </div>
          

        ))}
      </div>
    </div>

    </>
    )

}

export default Home