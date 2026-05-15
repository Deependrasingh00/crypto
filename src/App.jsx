import React from 'react'
import Header from './components/Header'
import Footer from './components/footer'
import { Outlet } from 'react-router-dom'

function App() {
  return (
    <>
    <div className='max-w-7xl mx-auto '>
      
    <Header/>
    <Outlet/>
    <Footer/>
    </div>

    
    
    </>
  )
}

export default App