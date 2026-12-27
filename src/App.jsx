import { Routes, Route } from 'react-router-dom'
import Header  from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Project from './pages/Project.jsx'


function App() {

  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
        <Route path="/portfolio/:slug" element={<Project />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
