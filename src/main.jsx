import { createElement, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,createRoutesFromElements,Route,RouterProvider } from 'react-router-dom'
import Businesses from './pages/Businesses.jsx'
import Developers from './pages/Developers.jsx'
import Graph from './pages/Graph.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'


const Router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<App />}>
      <Route path='/businesses' element={<Businesses/>}Route/>
      <Route path='/' element={<Home/>}Route/>
      <Route path='/developers' element={<Developers/>}Route/>
      <Route path='/graph' element={<Graph/>}Route/>
    </Route>
    <Route path='/login' element={<Login/>}Route/>
    </>

   
  )

  
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={Router} />
  </StrictMode>,
)
