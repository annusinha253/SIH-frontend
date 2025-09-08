import { useState } from 'react'
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";


import './App.css'
import { BrowserRouter as Router, Routes, Route, Form } from "react-router-dom";
import HomePage from './pages/HomePage';
import LandingPage from './pages/LandingPage';
function App() {
  
  return (
    <>
    <Router>
      <Routes>
         <Route path='/' element={<LandingPage />}> </Route>
        <Route path='/HomePage' element={<HomePage />}> </Route>
      </Routes>
    </Router>
     
    </>
  )
}

export default App
