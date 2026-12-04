
import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Feed from './pages/Feed'
import Marketplace from "./pages/Marketplace";
import Roommates from './pages/Roommates'
import Teams from "./pages/Teams";
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Events from './pages/Events'

const App = () => {
  return (
    <>
    <Toaster />
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/feed' element={<Feed/>}/>
      <Route path='/events' element={<Events />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path='/roommates' element={<Roommates/>}/>
      <Route path="/teams" element={<Teams />} />
    </Routes>
    <Footer/>
    </>
  )
}

export default App