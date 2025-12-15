import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Education from './pages/Education'
import Skills from './pages/Skills'
import WorkExperience from './pages/WorkExperience'
import Projects from './pages/Projects'
import Achievements from './pages/Achievements'
import Positions from './pages/Positions'
import Contact from './pages/Contact'
import CodingProfiles from './pages/CodingProfiles'

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/work-experience" element={<WorkExperience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/coding-profiles" element={<CodingProfiles />} />
        </Routes>
        <ScrollToTop />
      </div>
    </Router>
  )
}

export default App

