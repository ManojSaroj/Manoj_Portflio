import { FaCode, FaDatabase, FaTools, FaBrain } from 'react-icons/fa'
import './Skills.css'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <FaCode />,
      skills: ['C++', 'Python', 'C']
    },
    {
      title: 'Web Development',
      icon: <FaCode />,
      skills: ['MERN Stack', 'ReactJS', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS', 'JavaScript']
    },
    {
      title: 'AI/ML',
      icon: <FaBrain />,
      skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'YOLOv8', 'OpenCV']
    },
    {
      title: 'Database & Tools',
      icon: <FaDatabase />,
      skills: ['SQL', 'MongoDB', 'Git', 'GitHub', 'VS Code']
    }
  ]

  return (
    <div className="container">
      <h1 className="page-title">Technical Skills</h1>
      
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category glass fade-in-up">
            <div className="skill-category-header">
              <div className="skill-icon">{category.icon}</div>
              <h2 className="skill-category-title">{category.title}</h2>
            </div>
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <span key={skillIndex} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="soft-skills glass fade-in-up">
        <h2 className="soft-skills-title">Soft Skills</h2>
        <div className="skills-list">
          {['Event Management', 'Sports', 'Leadership', 'Problem Solving', 'Teamwork'].map((skill, index) => (
            <span key={index} className="skill-tag soft-skill">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Skills

