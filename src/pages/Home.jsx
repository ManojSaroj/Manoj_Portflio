import { Link } from 'react-router-dom'
import { FaArrowRight, FaCode, FaGraduationCap, FaTrophy, FaBriefcase, FaDownload } from 'react-icons/fa'
import './Home.css'

const Home = () => {
  const handleResumeDownload = () => {
    // Update this path to your actual resume file
    const link = document.createElement('a')
    link.href = '/updatedResumeManoj.pdf'
    link.download = 'Manoj_Kumar_Saroj_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content glass fade-in-up">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Manoj Kumar Saroj</span>
            </h1>
            <p className="hero-subtitle">
              B.Tech Student | Web Developer | AI/ML Enthusiast
            </p>
            <p className="hero-description">
              Currently pursuing B.Tech in Information Technology from National Institute of Technology, Raipur. 
              Passionate about building innovative web solutions and exploring the realms of Artificial Intelligence and Machine Learning.
            </p>
            <div className="hero-buttons">
              <Link to="/projects" className="btn btn-primary">
                View My Work <FaArrowRight />
              </Link>
              <Link to="/contact" className="btn">
                Get In Touch
              </Link>
              {/* <button onClick={handleResumeDownload} className="btn btn-resume">
                <FaDownload /> Download Resume
              </button> */}
            </div>
          </div>
        </div>

        <div className="quick-links glass-strong fade-in-up">
          <Link to="/education" className="quick-link">
            <FaGraduationCap className="quick-icon" />
            <span>Education</span>
          </Link>
          <Link to="/skills" className="quick-link">
            <FaCode className="quick-icon" />
            <span>Skills</span>
          </Link>
          <Link to="/work-experience" className="quick-link">
            <FaBriefcase className="quick-icon" />
            <span>Experience</span>
          </Link>
          <Link to="/achievements" className="quick-link">
            <FaTrophy className="quick-icon" />
            <span>Achievements</span>
          </Link>
        </div>

        <div className="stats-section glass fade-in-up">
          <div className="stat-item">
            <div className="stat-number">100+</div>
            <div className="stat-label">Problems Solved</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">3+</div>
            <div className="stat-label">Projects</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">2</div>
            <div className="stat-label">Internships</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">2026</div>
            <div className="stat-label">Graduation Year</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

