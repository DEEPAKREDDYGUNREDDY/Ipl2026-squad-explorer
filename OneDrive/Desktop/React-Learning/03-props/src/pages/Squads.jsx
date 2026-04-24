import { useState } from 'react'
import Playing11 from '../components/Playing11'
import Cards from '../components/cards'
import '../App.css'

function Squads(){

     const[selectedTeam,setSelectedTeam]=useState(null)

     const[teamm,setTeamm]=useState("All")

     const teamsData = [
  {
    name: "Chennai Super Kings",
    capital: "Chennai",
    titles:"🏆🏆🏆🏆🏆",
    image: "https://documents.iplt20.com/ipl/CSK/Logos/Logooutline/CSKoutline.png",
    players: [
      { name: "Ruturaj Gaikwad (C)", role: "BAT", image: "https://ui-avatars.com/api/?name=Ruturaj+Gaikwad&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 73, runs: 2669, strikeRate: 139.5, fifties: 21, hundreds: 1 } },
      { name: "Sanju Samson", role: "BAT", image: "https://ui-avatars.com/api/?name=Sanju+Samson&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 175, runs: 4704, strikeRate: 138.9, fifties: 28, hundreds: 3 } },
      { name: "Dewald Brevis", role: "BAT", image: "https://ui-avatars.com/api/?name=Dewald+Brevis&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 20, runs: 439, strikeRate: 165.2, fifties: 2, hundreds: 0 } },
      { name: "Shivam Dube", role: "AR", image: "https://ui-avatars.com/api/?name=Shivam+Dube&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 79, runs: 1570, wickets: 10, strikeRate: 147.8, economy: 9.2, fifties: 9, hundreds: 0 } },
      { name: "MS Dhoni (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=MS+Dhoni&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 278, runs: 5439, strikeRate: 137.5, fifties: 24, hundreds: 0 } },
      { name: "Jamie Overton", role: "AR", image: "https://ui-avatars.com/api/?name=Jamie+Overton&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 6, runs: 92, wickets: 4, strikeRate: 143.7, economy: 9.8 } },
      { name: "Prashant Veer", role: "AR", image: "https://ui-avatars.com/api/?name=Prashant+Veer&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 0, runs: 0, wickets: 0, strikeRate: 0, economy: 0 } },
      { name: "Kartik Sharma", role: "AR", image: "https://ui-avatars.com/api/?name=Kartik+Sharma&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 0, runs: 0, wickets: 0, strikeRate: 0, economy: 0 } },
      { name: "Rahul Chahar", role: "BOWL", image: "https://ui-avatars.com/api/?name=Rahul+Chahar&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 82, wickets: 76, economy: 7.8, strikeRate: 19.2 } },
      { name: "Khaleel Ahmed", role: "BOWL", image: "https://ui-avatars.com/api/?name=Khaleel+Ahmed&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 60, wickets: 73, economy: 8.8, strikeRate: 15.6 } },
      { name: "Noor Ahmad", role: "BOWL", image: "https://ui-avatars.com/api/?name=Noor+Ahmad&background=fdb913&color=1a1a1a&size=200&bold=true", stats: { matches: 32, wickets: 45, economy: 8.0, strikeRate: 13.8 } }
    ]
  },
  {
    name: "Mumbai Indians",
    capital: "Mumbai",
    titles:"🏆🏆🏆🏆🏆",
    image: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png",
    players: [
      { name: "Rohit Sharma", role: "BAT", image: "https://ui-avatars.com/api/?name=Rohit+Sharma&background=004c93&color=fff&size=200&bold=true", stats: { matches: 267, runs: 6845, strikeRate: 131.2, fifties: 44, hundreds: 2 } },
      { name: "Ryan Rickelton (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=Ryan+Rickelton&background=004c93&color=fff&size=200&bold=true", stats: { matches: 14, runs: 434, strikeRate: 150.7, fifties: 3, hundreds: 0 } },
      { name: "Suryakumar Yadav", role: "BAT", image: "https://ui-avatars.com/api/?name=Suryakumar+Yadav&background=004c93&color=fff&size=200&bold=true", stats: { matches: 157, runs: 4004, strikeRate: 143.5, fifties: 28, hundreds: 2 } },
      { name: "Tilak Varma", role: "BAT", image: "https://ui-avatars.com/api/?name=Tilak+Varma&background=004c93&color=fff&size=200&bold=true", stats: { matches: 40, runs: 1202, strikeRate: 142.8, fifties: 9, hundreds: 0 } },
      { name: "Will Jacks", role: "AR", image: "https://ui-avatars.com/api/?name=Will+Jacks&background=004c93&color=fff&size=200&bold=true", stats: { matches: 22, runs: 585, wickets: 8, strikeRate: 172.1, economy: 8.9, fifties: 4, hundreds: 1 } },
      { name: "Hardik Pandya (C)", role: "AR", image: "https://ui-avatars.com/api/?name=Hardik+Pandya&background=004c93&color=fff&size=200&bold=true", stats: { matches: 139, runs: 2649, wickets: 63, strikeRate: 146.3, economy: 8.7, fifties: 11, hundreds: 0 } },
      { name: "Naman Dhir", role: "AR", image: "https://ui-avatars.com/api/?name=Naman+Dhir&background=004c93&color=fff&size=200&bold=true", stats: { matches: 21, runs: 311, wickets: 2, strikeRate: 148.8, economy: 9.1 } },
      { name: "Shardul Thakur", role: "AR", image: "https://ui-avatars.com/api/?name=Shardul+Thakur&background=004c93&color=fff&size=200&bold=true", stats: { matches: 107, runs: 368, wickets: 104, strikeRate: 155.9, economy: 9.2 } },
      { name: "Jasprit Bumrah", role: "BOWL", image: "https://ui-avatars.com/api/?name=Jasprit+Bumrah&background=004c93&color=fff&size=200&bold=true", stats: { matches: 133, wickets: 165, economy: 7.3, strikeRate: 18.4 } },
      { name: "Trent Boult", role: "BOWL", image: "https://ui-avatars.com/api/?name=Trent+Boult&background=004c93&color=fff&size=200&bold=true", stats: { matches: 97, wickets: 110, economy: 8.4, strikeRate: 20.0 } },
      { name: "Allah Ghazanfar", role: "BOWL", image: "https://ui-avatars.com/api/?name=Allah+Ghazanfar&background=004c93&color=fff&size=200&bold=true", stats: { matches: 3, wickets: 3, economy: 8.9, strikeRate: 20.0 } }
    ]
  },
  {
    name: "Royal Challengers Bengaluru",
    capital: "Bangalore",
    titles:"🏆",
    image: "https://documents.iplt20.com/ipl/RCB/Logos/Logooutline/RCBoutline.png",
    players: [
      { name: "Virat Kohli", role: "BAT", image: "https://ui-avatars.com/api/?name=Virat+Kohli&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 267, runs: 8661, strikeRate: 132.1, fifties: 63, hundreds: 8 } },
      { name: "Phil Salt (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=Phil+Salt&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 27, runs: 882, strikeRate: 167.4, fifties: 6, hundreds: 0 } },
      { name: "Rajat Patidar (C)", role: "BAT", image: "https://ui-avatars.com/api/?name=Rajat+Patidar&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 45, runs: 1270, strikeRate: 152.0, fifties: 6, hundreds: 1 } },
      { name: "Venkatesh Iyer", role: "AR", image: "https://ui-avatars.com/api/?name=Venkatesh+Iyer&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 57, runs: 1381, wickets: 6, strikeRate: 138.5, economy: 8.9, fifties: 8, hundreds: 0 } },
      { name: "Tim David", role: "BAT", image: "https://ui-avatars.com/api/?name=Tim+David&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 38, runs: 753, strikeRate: 170.3, fifties: 3, hundreds: 0 } },
      { name: "Jitesh Sharma", role: "WK", image: "https://ui-avatars.com/api/?name=Jitesh+Sharma&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 45, runs: 870, strikeRate: 162.7, fifties: 3, hundreds: 0 } },
      { name: "Krunal Pandya", role: "AR", image: "https://ui-avatars.com/api/?name=Krunal+Pandya&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 132, runs: 1593, wickets: 83, strikeRate: 136.2, economy: 7.4, fifties: 3, hundreds: 0 } },
      { name: "Bhuvneshwar Kumar", role: "BOWL", image: "https://ui-avatars.com/api/?name=Bhuvneshwar+Kumar&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 176, wickets: 193, economy: 7.5, strikeRate: 21.1 } },
      { name: "Jacob Duffy", role: "BOWL", image: "https://ui-avatars.com/api/?name=Jacob+Duffy&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 2, wickets: 2, economy: 8.7, strikeRate: 21.0 } },
      { name: "Josh Hazlewood", role: "BOWL", image: "https://ui-avatars.com/api/?name=Josh+Hazlewood&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 42, wickets: 49, economy: 8.4, strikeRate: 19.8 } },
      { name: "Yash Dayal", role: "BOWL", image: "https://ui-avatars.com/api/?name=Yash+Dayal&background=d4213d&color=fff&size=200&bold=true", stats: { matches: 34, wickets: 30, economy: 9.0, strikeRate: 22.6 } }
    ]
  },
  {
    name: "Sunrisers Hyderabad",
    capital: "Hyderabad",
    titles:"🏆",
    image: "https://documents.iplt20.com/ipl/SRH/Logos/Logooutline/SRHoutline.png",
    players: [
      { name: "Abhishek Sharma", role: "BAT", image: "https://ui-avatars.com/api/?name=Abhishek+Sharma&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 54, runs: 1402, strikeRate: 162.4, fifties: 7, hundreds: 1 } },
      { name: "Travis Head", role: "BAT", image: "https://ui-avatars.com/api/?name=Travis+Head&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 43, runs: 1446, strikeRate: 178.8, fifties: 10, hundreds: 1 } },
      { name: "Ishan Kishan", role: "BAT", image: "https://ui-avatars.com/api/?name=Ishan+Kishan&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 114, runs: 2881, strikeRate: 135.9, fifties: 19, hundreds: 1 } },
      { name: "Heinrich Klaasen (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=Heinrich+Klaasen&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 43, runs: 1286, strikeRate: 174.5, fifties: 10, hundreds: 1 } },
      { name: "Liam Livingstone", role: "AR", image: "https://ui-avatars.com/api/?name=Liam+Livingstone&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 46, runs: 888, wickets: 14, strikeRate: 152.6, economy: 9.0, fifties: 4, hundreds: 0 } },
      { name: "Nitish Kumar Reddy", role: "AR", image: "https://ui-avatars.com/api/?name=Nitish+Reddy&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 25, runs: 556, wickets: 4, strikeRate: 148.9, economy: 9.6 } },
      { name: "Pat Cummins (C)", role: "BOWL", image: "https://ui-avatars.com/api/?name=Pat+Cummins&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 42, wickets: 48, economy: 8.7, strikeRate: 18.9 } },
      { name: "Harshal Patel", role: "BOWL", image: "https://ui-avatars.com/api/?name=Harshal+Patel&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 118, wickets: 137, economy: 8.7, strikeRate: 15.5 } },
      { name: "Jaydev Unadkat", role: "BOWL", image: "https://ui-avatars.com/api/?name=Jaydev+Unadkat&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 95, wickets: 92, economy: 8.5, strikeRate: 20.2 } },
      { name: "Shivam Mavi", role: "BOWL", image: "https://ui-avatars.com/api/?name=Shivam+Mavi&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 29, wickets: 23, economy: 9.3, strikeRate: 22.5 } },
      { name: "Zeeshan Ansari", role: "BOWL", image: "https://ui-avatars.com/api/?name=Zeeshan+Ansari&background=ef9f27&color=fff&size=200&bold=true", stats: { matches: 4, wickets: 3, economy: 8.4, strikeRate: 24.0 } }
    ]
  },
  {
    name: "Rajasthan Royals",
    capital: "Jaipur",
    titles:"🏆",
    image: "https://documents.iplt20.com/ipl/RR/Logos/Logooutline/RRoutline.png",
    players: [
      { name: "Yashasvi Jaiswal", role: "BAT", image: "https://ui-avatars.com/api/?name=Yashasvi+Jaiswal&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 53, runs: 1900, strikeRate: 152.6, fifties: 13, hundreds: 1 } },
      { name: "Vaibhav Suryavanshi", role: "BAT", image: "https://ui-avatars.com/api/?name=Vaibhav+Suryavanshi&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 7, runs: 252, strikeRate: 206.5, fifties: 1, hundreds: 1 } },
      { name: "Lhuan-dre Pretorius", role: "BAT", image: "https://ui-avatars.com/api/?name=Lhuan+Pretorius&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 0, runs: 0, strikeRate: 0, fifties: 0, hundreds: 0 } },
      { name: "Riyan Parag", role: "AR", image: "https://ui-avatars.com/api/?name=Riyan+Parag&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 82, runs: 1561, wickets: 5, strikeRate: 140.2, economy: 8.8, fifties: 8, hundreds: 0 } },
      { name: "Dhruv Jurel (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=Dhruv+Jurel&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 22, runs: 361, strikeRate: 155.2, fifties: 0, hundreds: 0 } },
      { name: "Shimron Hetmyer", role: "BAT", image: "https://ui-avatars.com/api/?name=Shimron+Hetmyer&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 74, runs: 1356, strikeRate: 151.8, fifties: 5, hundreds: 0 } },
      { name: "Sam Curran", role: "AR", image: "https://ui-avatars.com/api/?name=Sam+Curran&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 58, runs: 773, wickets: 53, strikeRate: 143.5, economy: 9.3, fifties: 2, hundreds: 0 } },
      { name: "Ravindra Jadeja", role: "AR", image: "https://ui-avatars.com/api/?name=Ravindra+Jadeja&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 254, runs: 3203, wickets: 160, strikeRate: 130.9, economy: 7.6, fifties: 3, hundreds: 0 } },
      { name: "Ravi Bishnoi", role: "BOWL", image: "https://ui-avatars.com/api/?name=Ravi+Bishnoi&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 61, wickets: 59, economy: 8.0, strikeRate: 20.4 } },
      { name: "Jofra Archer", role: "BOWL", image: "https://ui-avatars.com/api/?name=Jofra+Archer&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 48, wickets: 53, economy: 7.8, strikeRate: 19.5 } },
      { name: "Sandeep Sharma", role: "BOWL", image: "https://ui-avatars.com/api/?name=Sandeep+Sharma&background=ea1a85&color=fff&size=200&bold=true", stats: { matches: 116, wickets: 124, economy: 8.0, strikeRate: 20.8 } }
    ]
  },
  {
    name: "Kolkata Knight Riders",
    capital: "Kolkata",
    titles:"🏆🏆🏆",
    image: "https://documents.iplt20.com/ipl/KKR/Logos/Logooutline/KKRoutline.png",
    players: [
      { name: "Cameron Green", role: "AR", image: "https://ui-avatars.com/api/?name=Cameron+Green&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 22, runs: 452, wickets: 15, strikeRate: 152.0, economy: 9.1, fifties: 2, hundreds: 0 } },
      { name: "Finn Allen (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=Finn+Allen&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 3, runs: 84, strikeRate: 166.0, fifties: 1, hundreds: 0 } },
      { name: "Ajinkya Rahane (C)", role: "BAT", image: "https://ui-avatars.com/api/?name=Ajinkya+Rahane&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 185, runs: 4642, strikeRate: 125.3, fifties: 31, hundreds: 2 } },
      { name: "Angkrish Raghuvanshi", role: "BAT", image: "https://ui-avatars.com/api/?name=Angkrish+Raghuvanshi&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 16, runs: 249, strikeRate: 153.2, fifties: 1, hundreds: 0 } },
      { name: "Sunil Narine", role: "AR", image: "https://ui-avatars.com/api/?name=Sunil+Narine&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 184, runs: 1534, wickets: 194, strikeRate: 161.6, economy: 6.7, fifties: 6, hundreds: 1 } },
      { name: "Rinku Singh", role: "BAT", image: "https://ui-avatars.com/api/?name=Rinku+Singh&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 68, runs: 1474, strikeRate: 149.5, fifties: 5, hundreds: 0 } },
      { name: "Ramandeep Singh", role: "AR", image: "https://ui-avatars.com/api/?name=Ramandeep+Singh&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 24, runs: 173, wickets: 6, strikeRate: 168.9, economy: 9.1 } },
      { name: "Harshit Rana", role: "BOWL", image: "https://ui-avatars.com/api/?name=Harshit+Rana&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 25, wickets: 28, economy: 9.3, strikeRate: 17.2 } },
      { name: "Varun Chakravarthy", role: "BOWL", image: "https://ui-avatars.com/api/?name=Varun+Chakravarthy&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 75, wickets: 93, economy: 7.3, strikeRate: 16.4 } },
      { name: "Matheesha Pathirana", role: "BOWL", image: "https://ui-avatars.com/api/?name=Matheesha+Pathirana&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 30, wickets: 39, economy: 8.7, strikeRate: 14.8 } },
      { name: "Vaibhav Arora", role: "BOWL", image: "https://ui-avatars.com/api/?name=Vaibhav+Arora&background=3a225d&color=fff&size=200&bold=true", stats: { matches: 24, wickets: 22, economy: 8.7, strikeRate: 19.6 } }
    ]
  },
  {
    name: "Delhi Capitals",
    capital: "Delhi",
    titles:"No title",
    image: "https://documents.iplt20.com/ipl/DC/Logos/LogoOutline/DCoutline.png",
    players: [
      { name: "KL Rahul (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=KL+Rahul&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 132, runs: 4938, strikeRate: 136.3, fifties: 38, hundreds: 4 } },
      { name: "Ben Duckett", role: "BAT", image: "https://ui-avatars.com/api/?name=Ben+Duckett&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 1, runs: 5, strikeRate: 83.3, fifties: 0, hundreds: 0 } },
      { name: "Nitish Rana", role: "BAT", image: "https://ui-avatars.com/api/?name=Nitish+Rana&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 118, runs: 2707, strikeRate: 133.9, fifties: 17, hundreds: 0 } },
      { name: "Tristan Stubbs", role: "BAT", image: "https://ui-avatars.com/api/?name=Tristan+Stubbs&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 31, runs: 656, strikeRate: 161.8, fifties: 4, hundreds: 0 } },
      { name: "Axar Patel (C)", role: "AR", image: "https://ui-avatars.com/api/?name=Axar+Patel&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 152, runs: 1741, wickets: 126, strikeRate: 137.5, economy: 7.4, fifties: 3, hundreds: 0 } },
      { name: "David Miller", role: "BAT", image: "https://ui-avatars.com/api/?name=David+Miller&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 131, runs: 2786, strikeRate: 138.4, fifties: 11, hundreds: 1 } },
      { name: "Ashutosh Sharma", role: "AR", image: "https://ui-avatars.com/api/?name=Ashutosh+Sharma&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 19, runs: 376, wickets: 2, strikeRate: 154.1, economy: 10.8 } },
      { name: "Auqib Nabi Dar", role: "BOWL", image: "https://ui-avatars.com/api/?name=Auqib+Nabi&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 0, wickets: 0, economy: 0, strikeRate: 0 } },
      { name: "Kuldeep Yadav", role: "BOWL", image: "https://ui-avatars.com/api/?name=Kuldeep+Yadav&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 82, wickets: 90, economy: 8.3, strikeRate: 17.0 } },
      { name: "Mitchell Starc", role: "BOWL", image: "https://ui-avatars.com/api/?name=Mitchell+Starc&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 41, wickets: 54, economy: 8.4, strikeRate: 16.6 } },
      { name: "T. Natarajan", role: "BOWL", image: "https://ui-avatars.com/api/?name=T+Natarajan&background=0078bc&color=fff&size=200&bold=true", stats: { matches: 54, wickets: 62, economy: 8.4, strikeRate: 17.9 } }
    ]
  },
  {
    name: "Punjab Kings",
    capital: "Mohali",
    titles:"No title",
    image: "https://documents.iplt20.com/ipl/PBKS/Logos/Logooutline/PBKSoutline.png",
    players: [
      { name: "Prabhsimran Singh (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=Prabhsimran+Singh&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 43, runs: 1097, strikeRate: 147.7, fifties: 6, hundreds: 0 } },
      { name: "Priyansh Arya", role: "BAT", image: "https://ui-avatars.com/api/?name=Priyansh+Arya&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 14, runs: 475, strikeRate: 189.5, fifties: 2, hundreds: 1 } },
      { name: "Shreyas Iyer (C)", role: "BAT", image: "https://ui-avatars.com/api/?name=Shreyas+Iyer&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 125, runs: 3540, strikeRate: 133.8, fifties: 25, hundreds: 1 } },
      { name: "Nehal Wadhera", role: "BAT", image: "https://ui-avatars.com/api/?name=Nehal+Wadhera&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 22, runs: 340, strikeRate: 135.5, fifties: 1, hundreds: 0 } },
      { name: "Marcus Stoinis", role: "AR", image: "https://ui-avatars.com/api/?name=Marcus+Stoinis&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 105, runs: 1935, wickets: 31, strikeRate: 141.8, economy: 9.4, fifties: 10, hundreds: 1 } },
      { name: "Shashank Singh", role: "BAT", image: "https://ui-avatars.com/api/?name=Shashank+Singh&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 34, runs: 773, strikeRate: 163.2, fifties: 5, hundreds: 0 } },
      { name: "Cooper Connolly", role: "AR", image: "https://ui-avatars.com/api/?name=Cooper+Connolly&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 0, runs: 0, wickets: 0, strikeRate: 0, economy: 0 } },
      { name: "Marco Jansen", role: "AR", image: "https://ui-avatars.com/api/?name=Marco+Jansen&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 14, runs: 98, wickets: 16, strikeRate: 145.6, economy: 8.9 } },
      { name: "Arshdeep Singh", role: "BOWL", image: "https://ui-avatars.com/api/?name=Arshdeep+Singh&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 79, wickets: 99, economy: 8.9, strikeRate: 16.6 } },
      { name: "Yuzvendra Chahal", role: "BOWL", image: "https://ui-avatars.com/api/?name=Yuzvendra+Chahal&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 160, wickets: 221, economy: 7.8, strikeRate: 16.2 } },
      { name: "Lockie Ferguson", role: "BOWL", image: "https://ui-avatars.com/api/?name=Lockie+Ferguson&background=aa1e2e&color=fff&size=200&bold=true", stats: { matches: 32, wickets: 32, economy: 9.0, strikeRate: 18.5 } }
    ]
  },
  {
    name: "Gujarat Titans",
    capital: "Ahmedabad",
    titles:"🏆",
    image: "https://documents.iplt20.com/ipl/GT/Logos/Logooutline/GToutline.png",
    players: [
      { name: "Shubman Gill (C)", role: "BAT", image: "https://ui-avatars.com/api/?name=Shubman+Gill&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 103, runs: 3698, strikeRate: 140.3, fifties: 27, hundreds: 4 } },
      { name: "Sai Sudharsan", role: "BAT", image: "https://ui-avatars.com/api/?name=Sai+Sudharsan&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 37, runs: 1405, strikeRate: 139.6, fifties: 12, hundreds: 1 } },
      { name: "Jos Buttler (WK)", role: "WK", image: "https://ui-avatars.com/api/?name=Jos+Buttler&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 121, runs: 4103, strikeRate: 149.7, fifties: 27, hundreds: 8 } },
      { name: "Tom Banton", role: "BAT", image: "https://ui-avatars.com/api/?name=Tom+Banton&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 3, runs: 40, strikeRate: 114.2, fifties: 0, hundreds: 0 } },
      { name: "Washington Sundar", role: "AR", image: "https://ui-avatars.com/api/?name=Washington+Sundar&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 58, runs: 397, wickets: 30, strikeRate: 115.9, economy: 7.3 } },
      { name: "Shahrukh Khan", role: "BAT", image: "https://ui-avatars.com/api/?name=Shahrukh+Khan&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 45, runs: 658, strikeRate: 143.8, fifties: 2, hundreds: 0 } },
      { name: "Rahul Tewatia", role: "AR", image: "https://ui-avatars.com/api/?name=Rahul+Tewatia&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 93, runs: 1020, wickets: 21, strikeRate: 137.8, economy: 8.1, fifties: 2, hundreds: 0 } },
      { name: "Rashid Khan", role: "BOWL", image: "https://ui-avatars.com/api/?name=Rashid+Khan&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 117, wickets: 139, economy: 6.9, strikeRate: 19.4 } },
      { name: "Mohammed Siraj", role: "BOWL", image: "https://ui-avatars.com/api/?name=Mohammed+Siraj&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 96, wickets: 93, economy: 9.1, strikeRate: 23.6 } },
      { name: "Jason Holder", role: "AR", image: "https://ui-avatars.com/api/?name=Jason+Holder&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 36, runs: 203, wickets: 33, strikeRate: 125.9, economy: 8.7 } },
      { name: "Prasidh Krishna", role: "BOWL", image: "https://ui-avatars.com/api/?name=Prasidh+Krishna&background=1b2133&color=fff&size=200&bold=true", stats: { matches: 50, wickets: 45, economy: 9.0, strikeRate: 24.0 } }
    ]
  },
  {
    name: "Lucknow Super Giants",
    capital: "Lucknow",
    titles:"No title",
    image: "https://documents.iplt20.com/ipl/LSG/Logos/Logooutline/LSGoutline.png",
    players: [
      { name: "Mitchell Marsh", role: "AR", image: "https://ui-avatars.com/api/?name=Mitchell+Marsh&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 58, runs: 1217, wickets: 29, strikeRate: 137.1, economy: 8.6, fifties: 6, hundreds: 0 } },
      { name: "Aiden Markram", role: "BAT", image: "https://ui-avatars.com/api/?name=Aiden+Markram&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 82, runs: 1828, strikeRate: 135.9, fifties: 8, hundreds: 0 } },
      { name: "Nicholas Pooran", role: "BAT", image: "https://ui-avatars.com/api/?name=Nicholas+Pooran&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 93, runs: 2474, strikeRate: 170.7, fifties: 15, hundreds: 0 } },
      { name: "Rishabh Pant (C/WK)", role: "WK", image: "https://ui-avatars.com/api/?name=Rishabh+Pant&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 111, runs: 3284, strikeRate: 148.3, fifties: 18, hundreds: 1 } },
      { name: "Ayush Badoni", role: "AR", image: "https://ui-avatars.com/api/?name=Ayush+Badoni&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 41, runs: 724, wickets: 3, strikeRate: 131.4, economy: 8.9, fifties: 3, hundreds: 0 } },
      { name: "Shahbaz Ahmed", role: "AR", image: "https://ui-avatars.com/api/?name=Shahbaz+Ahmed&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 49, runs: 406, wickets: 14, strikeRate: 130.1, economy: 7.8 } },
      { name: "Wanindu Hasaranga", role: "AR", image: "https://ui-avatars.com/api/?name=Wanindu+Hasaranga&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 19, runs: 146, wickets: 20, strikeRate: 140.4, economy: 8.7 } },
      { name: "Mohammed Shami", role: "BOWL", image: "https://ui-avatars.com/api/?name=Mohammed+Shami&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 110, wickets: 133, economy: 8.6, strikeRate: 18.1 } },
      { name: "Mayank Yadav", role: "BOWL", image: "https://ui-avatars.com/api/?name=Mayank+Yadav&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 7, wickets: 8, economy: 7.4, strikeRate: 20.0 } },
      { name: "Avesh Khan", role: "BOWL", image: "https://ui-avatars.com/api/?name=Avesh+Khan&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 73, wickets: 76, economy: 8.8, strikeRate: 19.7 } },
      { name: "Mohsin Khan", role: "BOWL", image: "https://ui-avatars.com/api/?name=Mohsin+Khan&background=00a0e1&color=fff&size=200&bold=true", stats: { matches: 15, wickets: 18, economy: 8.3, strikeRate: 14.4 } }
    ]
  }
]

    


    



     const notitles=teamsData.filter((ele)=>(ele.titles==="No title"))
     const champ=teamsData.filter((ele)=>!(ele.titles==="No title"))



    return(

        <>
            {selectedTeam ? (
                  <Playing11 team={selectedTeam} onBack={()=>setSelectedTeam(null)} />
                ) : (
                
                <div className="mainsquad">
                <div className="squads">
                    <button onClick={()=>setTeamm("All")} >All</button>
                    <button onClick={()=>setTeamm("Champions")}>Champions</button>
                    <button onClick={()=>setTeamm("No title")}>No title</button>
                </div>

                {teamm==="All" && 
                <div className="parent">
                  
                    {teamsData.map((obj) => (
                      <Cards 
                        key={obj.name}
                        name={obj.name} 
                        title={obj.titles} 
                        image={obj.image}
                        onSelect={() => setSelectedTeam(obj)}
                      />
                    ))}
                    
                  </div>}
                  {teamm==="Champions" && 
                <div className="parent">
                  
                    {champ.map((obj) => (
                      <Cards 
                        key={obj.name}
                        name={obj.name} 
                        title={obj.titles} 
                        image={obj.image}
                        onSelect={() => setSelectedTeam(obj)}
                      />
                    ))}
                    
                  </div>}
                {teamm==="No title" && 
                <div className="parent">
                  
                    {notitles.map((obj) => (
                      <Cards 
                        key={obj.name}
                        name={obj.name} 
                        title={obj.titles} 
                        image={obj.image}
                        onSelect={() => setSelectedTeam(obj)}
                      />
                    ))}
                    
                  </div>}
            </div>
                
                
                )}
        </>
                
    )
}

export default Squads