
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

const App = () => {
  return (
    <>
    <Toaster />
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Feed' element={<Feed/>}/>
      <Route path='/Market' element={<Market/>}/>
      <Route path='/Roommates' element={<Roommates/>}/>
      <Route path='/Teammates' element={<Teammates/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App