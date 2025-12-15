import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaLink } from 'react-icons/fa'
import './WorkExperience.css'

const WorkExperience = () => {
  const experiences = [
    {
      company: 'Diternox OPC Pvt. Ltd.',
      location: 'Raipur, Chhattisgarh',
      position: 'Web Development Intern',
      type: 'On-site',
      duration: 'May 2025 - July 2025',
      website: 'www.diternox.com',
      description: [
        'Contributed to the development of an eCommerce website for Diternox during a 12-week offline internship',
        'Focused on integrating RESTful APIs and assisting in backend development using Node.js, Express.js, and MongoDB',
        'Collaborated with the in-office development team, showcasing strong learning ability and professionalism',
        'Gained practical experience in building scalable and maintainable web features',
        'Worked on complete MERN stack implementation in a real-world project environment'
      ],
      technologies: ['MERN Stack', 'Node.js', 'Express.js', 'MongoDB', 'RESTful APIs', 'eCommerce']
    },
    {
      company: 'CDAC, Noida',
      location: 'Remote',
      position: 'Ethical Hacking and Penetration Testing',
      type: 'Remote',
      duration: "April'25 - June'25",
      description: [
        'Worked on a project titled "Malware Behavior Analysis with Windows Registry Artifact Investigation", aligned with ISO 27001 compliance standards',
        'Conducted static and dynamic malware analysis using tools such as PEStudio, Ghidra, Procmon, Wireshark, and VirusTotal',
        'Investigated Windows Registry changes to identify persistence mechanisms, startup entries, and hidden malware footprints'
      ],
      technologies: ['PEStudio', 'Ghidra', 'Procmon', 'Wireshark', 'VirusTotal', 'Windows Registry Analysis']
    }
  ]

  return (
    <div className="container">
      <h1 className="page-title">Work Experience</h1>
      
      <div className="experience-timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-card glass fade-in-up">
            <div className="experience-header">
              <div className="experience-icon">
                <FaBriefcase />
              </div>
              <div className="experience-title-section">
                <h2 className="experience-position">{exp.position}</h2>
                <h3 className="experience-company">{exp.company}</h3>
                <div className="experience-meta">
                  <span className="experience-location">
                    <FaMapMarkerAlt /> {exp.location}
                  </span>
                  <span className="experience-type">{exp.type}</span>
                </div>
              </div>
            </div>
            
            <div className="experience-duration">
              <FaCalendarAlt /> {exp.duration}
            </div>

            {exp.website && (
              <div className="experience-website">
                <FaLink /> <a href={`https://${exp.website}`} target="_blank" rel="noopener noreferrer">{exp.website}</a>
              </div>
            )}

            <div className="experience-description">
              <h4>Key Responsibilities & Achievements:</h4>
              <ul>
                {exp.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="experience-technologies">
              <h4>Technologies Used:</h4>
              <div className="tech-tags">
                {exp.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WorkExperience

