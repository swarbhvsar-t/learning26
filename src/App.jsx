import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Headercomponent1 } from './components/Headercomponent1'
import { Footercomponent1 } from './components/Footercomponent1'
import { Route, Routes } from 'react-router-dom'

import { NetflixHome } from "./components/NetflixHome";
import { NetflixMovies } from "./components/NetflixMovies";
import { NetflixShows } from "./components/NetflixShows";
import { Navbar } from "./components/Navbar";
import { HomeComponent } from "./components/HomeComponent";
import { NetflixBooks } from "./components/NetflixBooks";



import './App.css'
import { ErrorNotFound } from './components/ErrorNotFound'
import { Watch } from './components/Watch'
import { Teams } from './components/Teams'
import { TeamDetails } from './components/TeamDetails'
import { Employee } from './components/Employee'
import { Employeelist } from './components/Employeelist'
import { Formdemo } from './components/form/Formdemo'
import { Formdemo1 } from './components/form/Formdemo1'
import { Apidemo2 } from './components/api/Apidemo2.jsx'
import { Apidemo3 } from './components/api/Apidemo3.jsx'


function App() {

  return (
    <>
      <div>
        <Navbar></Navbar>
       <Routes>
        <Route path="/netflixhome" element={<NetflixHome />}></Route>
        <Route path="/netflixmovies" element={<NetflixMovies />}></Route>
        <Route path="/netflixshows" element={<NetflixShows />}></Route>
        <Route path="/netflixBooks" element={<NetflixBooks />}></Route>
        <Route path="/" element = {<HomeComponent/>}></Route>
        <Route path="/*" element= {<ErrorNotFound/>}></Route>
        <Route path="/watch/:name" element={<Watch/>}></Route> 
        <Route path="/Teams" element={<Teams/>}></Route>   
         <Route path="/TeamDetails/:name" element={<TeamDetails/>}></Route> 
         <Route path='/Employee' element={<Employee/>}></Route> 
         <Route path='/Employeelist' element={<Employeelist/>}></Route>
         <Route path="/Formdemo" element={<Formdemo/>}></Route>
         <Route path="/Formdemo1" element={<Formdemo1/>}></Route>
         <Route path="/Apidemo2" element={<Apidemo2/>}></Route>
         <Route path='/Apidemo3' element={<Apidemo3/>}></Route>
             </Routes>

      
      </div>
    </>
  )
}

export default App
