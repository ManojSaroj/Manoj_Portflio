import { FaUsers, FaCrown, FaHandsHelping } from 'react-icons/fa'
import './Positions.css'

const Positions = () => {
  const positions = [
    {
      title: 'Captain',
      organization: 'YOGA Team, NIT Raipur',
      duration: 'Feb 2025 - Present',
      icon: <FaCrown />,
      description: 'I am the captain of the NIT Raipur Yoga team, which won the All India Inter-NIT Yoga Competition. Leading the team to this achievement, while also contributing as a participant, has strengthened my leadership, discipline, and teamwork skills.',
      color: '#FFD700'
    },
    {
      title: 'Member',
      organization: 'Unnat Bharat Abhiyan (UBA), NIT Raipur',
      duration: 'Jan 2024 - Present',
      icon: <FaUsers />,
      description: 'As a member of Unnat Bharat Abhiyan at NIT Raipur, I actively participate in initiatives aimed at rural development. My role involves identifying local challenges in nearby villages and contributing to sustainable solutions through awareness drives, surveys, and technical inputs. This experience has helped me connect academic learning with the impact of the real world community.',
      color: '#fbbf24'
    },
    {
      title: 'Volunteer',
      organization: 'Teem Sanskriti, NIT Raipur',
      duration: 'Jan 2023',
      icon: <FaHandsHelping />,
      description: 'Volunteered at Eclectika, NIT Raipur\'s cultural festival, contributing to prop creation, fostering collaborations with fellow students, and overseeing event execution.',
      color: '#f59e0b'
    }
  ]

  return (
    <div className="container">
      <h1 className="page-title">Positions of Responsibility</h1>
      
      <div className="positions-timeline">
        {positions.map((position, index) => (
          <div key={index} className="position-card glass fade-in-up">
            <div className="position-header">
              <div className="position-icon" style={{ color: position.color }}>
                {position.icon}
              </div>
              <div className="position-title-section">
                <h2 className="position-title">{position.title}</h2>
                <h3 className="position-organization">{position.organization}</h3>
                <span className="position-duration">{position.duration}</span>
              </div>
            </div>
            <p className="position-description">{position.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Positions

