
import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Feed from './pages/Feed'
import Market from './pages/Market'
import Roommates from './pages/Roommates'
import Teammates from './pages/Teammates'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'

const App = () => {
  return (
    <>
    <Toaster />
    <Navbar/>
    <HeroSection/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/feed' element={<Feed/>}/>
      <Route path='/market' element={<Market/>}/>
      <Route path='/roommates' element={<Roommates/>}/>
      <Route path='/teammates' element={<Teammates/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App