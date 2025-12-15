import { FaGraduationCap, FaAward } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const educationData = [
    {
      degree: 'B.Tech in Information Technology',
      institution: 'National Institute of Technology, Raipur',
      year: '2026',
      grade: 'CGPA: 7.0 / 10.0',
      icon: <FaGraduationCap />,
      status: 'Pursuing'
    },
    {
      degree: 'Class XII (Intermediate)',
      institution: 'S Shiromani Inter College, Dhansari Pratapgarh',
      year: '2021',
      grade: '79%',
      icon: <FaAward />,
      board: 'UP Board'
    },
    {
      degree: 'Class X (High School)',
      institution: 'S Shiromani Inter College, Dhansari Pratapgarh',
      year: '2019',
      grade: '80.6%',
      icon: <FaAward />,
      board: 'UP Board'
    }
  ]

  return (
    <div className="container">
      <h1 className="page-title">Education</h1>
      
      <div className="education-timeline">
        {educationData.map((edu, index) => (
          <div key={index} className="education-card glass fade-in-up">
            <div className="education-icon">{edu.icon}</div>
            <div className="education-content">
              <div className="education-header">
                <h2 className="education-degree">{edu.degree}</h2>
                {edu.status && <span className="education-status">{edu.status}</span>}
              </div>
              <p className="education-institution">{edu.institution}</p>
              {edu.board && <p className="education-board">Board: {edu.board}</p>}
              <div className="education-details">
                <span className="education-year">Year: {edu.year}</span>
                <span className="education-grade">{edu.grade}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Education

