import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { Route, Router } from 'react-router-dom'
import Intro from './About/Intro'
import './App.css'
import Receiver from './Container/Receiver'
import Footer from './Footer/Footer'
import Navbar from './Navbar/Navbar'
import Projects from './Sources/Projects'
import Skills from './Sources/Skills';
import Education from './Sources/Education';

function App() {


  return (
    < >
    
    <Router >
          <Routes>
            <Route path='/' element={
              <div>
        <Navbar/>
        <Intro/>
        <Receiver/>
        <Footer/>
        </div>
            }></Route>       
            <Route path='/projects' element={<Projects/>} />
            <Route path='/skills' element={<Skills/>}/>
            <Route path='/education' element={<Education/>}/>
          </Routes>
      </Router>
      
    </>
  )
}

export default App
