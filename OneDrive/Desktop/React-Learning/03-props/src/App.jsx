import { Route, Routes } from "react-router-dom";
 
import Home from './pages/Home'
import About from './pages/About'
import Cricketers from './pages/Cricketers'
import Squads from './pages/Squads'
import Footer from './components/footer'
import Navbar from './components/Navbar'
import Stats from './pages/stats'



function App(){

  


  


  return (
    <>
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />   
      <Route path="/teams" element={<Squads />} />


      <Route  path="/cricketers" element={<Cricketers />} />
      <Route path="/cricketers/stats" element={<Stats />} />
         
        
       
      
     
      <Route path="/about" element={<About />} />
      
    </Routes>

    

    <Footer />
    </>

    
    
  )
}

export default App