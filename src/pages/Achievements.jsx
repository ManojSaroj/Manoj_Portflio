import { FaTrophy, FaMedal, FaCertificate, FaCode } from 'react-icons/fa'
import './Achievements.css'

const Achievements = () => {
  const achievements = [
    {
      title: 'Winner - All India Inter NIT Yoga Tournament 2024-25',
      type: 'Sports Achievement',
      icon: <FaTrophy />,
      description: 'Led the NIT Raipur Yoga team as Captain to victory in the All India Inter-NIT Yoga Competition 2024-25',
      color: '#FFD700'
    },
    {
      title: '1st Runner Up - Inter NIT Yoga Competition 2023-24',
      type: 'Sports Achievement',
      icon: <FaMedal />,
      description: 'Achieved 1st Runner Up position in the Inter NIT Yoga Competition 2023-24',
      color: '#C0C0C0'
    },
    {
      title: '100+ Problems Solved',
      type: 'Coding Achievement',
      icon: <FaCode />,
      description: 'Solved 100+ questions on various competitive programming platforms including CodeChef, Codeforces, LeetCode, and GeeksforGeeks',
      color: '#fbbf24'
    },
    {
      title: 'IBM Skill Building Program - Web Development',
      type: 'Certification',
      icon: <FaCertificate />,
      description: 'Completed IBM Skill Building Program in Web Development, gaining expertise in modern web technologies',
      color: '#f59e0b'
    },
    {
      title: 'Various Small Achievements',
      type: 'Other Achievements',
      icon: <FaCertificate />,
      description: 'Multiple small winning achievements with certificates across various competitions and events',
      color: '#fcd34d'
    }
  ]

  return (
    <div className="container">
      <h1 className="page-title">Achievements</h1>
      
      <div className="achievements-grid">
        {achievements.map((achievement, index) => (
          <div key={index} className="achievement-card glass fade-in-up">
            <div className="achievement-icon" style={{ color: achievement.color }}>
              {achievement.icon}
            </div>
            <div className="achievement-content">
              <span className="achievement-type">{achievement.type}</span>
              <h2 className="achievement-title">{achievement.title}</h2>
              <p className="achievement-description">{achievement.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Achievements

