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
       </Routes>

      
      </div>
    </>
  )
}

export default App
