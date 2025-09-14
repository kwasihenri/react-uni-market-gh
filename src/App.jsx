
import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Viewme from './pages/Viewme/Viewme.jsx'
import About from "./pages/About/About.jsx";
import Shop from "./pages/Shop/Shop.jsx"
import Viewitem from "./pages/Viewitem/Viewitem.jsx"
import Viewseller from "./pages/Viewseller/Viewseller.jsx"
import Footer from './components/Footer/Footer.jsx'
import Report from './pages/Report/Report.jsx'
import Notfound from './pages/Notfound/Notfound.jsx'
import Promote from './pages/Promote/Promote.jsx'
import Post from './pages/Post/Post.jsx'

const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/viewitem/:id' element={<Viewitem/> } />
        <Route path='/promote/:id' element={<Promote/> } />
        <Route path='/promote' element={<Promote/> } />
        <Route path='/viewseller/:sid' element={<Viewseller/> } />
        <Route path='/report/:id' element={<Report/> } />
        <Route path='/viewme' element={<Viewme/> } />
        <Route path='/viewme/login' element={<Viewme/> } />
        <Route path='/about' element={<About/>} />
        <Route path='/about/:page' element={<About/>} />
        <Route path='/post' element={<Post/>} />
        <Route path='/shop/search/:search' element={<Shop/>} />
        <Route path='/shop/cat/:cat' element={<Shop/>} />
        <Route path='/shop/search/:search/loc/:loc' element={<Shop/>} />
        <Route path='/shop/loc/:loc' element={<Shop/>} />
        <Route path='/shop' element={<Shop/>} />
        <Route path='*' element={<Notfound/>} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App

