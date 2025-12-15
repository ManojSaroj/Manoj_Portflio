import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaCode } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  return (
    <div className="container">
      <h1 className="page-title">Get In Touch</h1>
      
      <div className="contact-content">
        <div className="contact-info glass fade-in-up">
          <h2 className="contact-section-title">Contact Information</h2>
          
          <div className="contact-items">
            <div className="contact-item">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <div className="contact-details">
                <h3>Email</h3>
                <a href="mailto:manojsaroj131119@gmail.com">manojsaroj131119@gmail.com</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="contact-details">
                <h3>Location</h3>
                <p>NIT Raipur, Chhattisgarh, India</p>
              </div>
            </div>
          </div>

          <div className="social-links">
            <h3 className="social-title">Connect with me</h3>
            <div className="social-icons">
              <a href="https://www.linkedin.com/in/manoj-saroj" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/ManojSaroj" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub />
                <span>GitHub</span>
              </a>
              <a href="/coding-profiles" className="social-link">
                <FaCode />
                <span>Coding Profiles</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact

