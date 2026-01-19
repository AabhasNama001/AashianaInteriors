import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import AboutUs from './components/AboutUs'
import ContactPage from './components/Contactpage'
import ProcessPage from './components/ProcessPage'
import MaterialsPage from './components/MaterialsPage'
import Gallery from './components/Gallery'

const Mainroutes = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/about' element={<AboutUs/>} />
            <Route path='/contact' element={<ContactPage/>} />
            <Route path='/process' element={<ProcessPage/>} />
            <Route path='/materials' element={<MaterialsPage/>} />
            <Route path='*' element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-4xl font-bold">404 - Page Not Found</h1></div>} />
            <Route path='/explore' element={<Gallery/>} />
        </Routes>
    </div>
  )
}

export default Mainroutes