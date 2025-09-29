import React from 'react'
import Getstated from './pages/Getstated'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Welcome from './pages/Welcome'
import { BrowserRouter , Routes , Route } from 'react-router-dom'



function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Getstated/>} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/login" element= {<Login/>} />
      <Route path='/welcome' element = {<Welcome/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
