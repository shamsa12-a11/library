import React from "react"

import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Home from "./components/home"
import Footer from "./components/Footer"
import AboutPage from "./components/about"
import Books from "./components/Books"
import CategoryPage from "./components/category"

function App(){
  return <div>
 
    <Routes>
       <Route path="/" element={<Home/>} />
       <Route path="/about" element={<AboutPage />} />
       <Route path="/category" element={<CategoryPage />} />

       

    
      </Routes>
       <Footer />
  </div>

}
export default App