import { FaCode, FaLink, FaCalendarAlt, FaTag } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'eCommerce Website',
      type: 'Full-Stack Web Application',
      duration: 'May 2025 - July 2025',
      description: 'Developed a complete eCommerce platform during internship at Diternox OPC Pvt. Ltd. Built with MERN stack, featuring user authentication, product management, shopping cart, payment integration, and admin dashboard.',
      technologies: ['MERN Stack', 'ReactJS', 'Node.js', 'Express.js', 'MongoDB', 'RESTful APIs'],
      link: 'www.diternox.com',
      highlights: [
        'Complete MERN stack implementation',
        'RESTful API integration',
        'Real-world project experience',
        'Scalable and maintainable architecture'
      ]
    },
    {
      title: 'Diabetic Retinopathy Detection',
      type: 'Deep Learning Model',
      duration: '2024',
      description: 'Built a deep learning model for early detection of diabetic retinopathy using medical image analysis. The model helps in identifying retinal abnormalities and assists in early diagnosis.',
      technologies: ['Python', 'Deep Learning', 'TensorFlow', 'Keras', 'Computer Vision', 'Image Processing'],
      highlights: [
        'Medical image classification',
        'Deep learning architecture',
        'High accuracy detection',
        'Healthcare application'
      ]
    },
    {
      title: 'Aerodip Company Website',
      type: 'Startup Website',
      duration: "Feb'25 - April'25",
      description: 'Designed and developed a full-stack website for Aerodip, an AI-focused product studio. Built SEO-friendly static pages with responsive UI and integrated tracking.',
      technologies: ['ReactJS', 'JavaScript', 'Tailwind CSS', 'Netlify'],
      link: 'Aerodip Website',
      highlights: [
        'SEO-optimized pages',
        'Responsive design',
        'Modern UI/UX',
        'Performance optimized'
      ]
    },
    {
      title: 'Collision Detection using GEN-AI',
      type: 'AI-Powered Collision Detection',
      duration: "Dec'24 - Jan'25",
      description: 'Built a real-time forward collision warning system using YOLOv8 and Flask. Enhanced visibility in the lane using ESRGAN. Secured PPI from Tata Elxsi in Teleport Season 2.',
      technologies: ['YOLOv8', 'Flask', 'Computer Vision', 'OpenCV', 'ESRGAN', 'MongoDB', 'ReactJS'],
      highlights: [
        'Real-time object detection',
        'Image enhancement using ESRGAN',
        'Secured PPI from Tata Elxsi',
        'Full-stack implementation'
      ]
    }
  ]

  return (
    <div className="container">
      <h1 className="page-title">Projects</h1>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass fade-in-up">
            <div className="project-header">
              <div className="project-icon">
                <FaCode />
              </div>
              <div className="project-title-section">
                <h2 className="project-title">{project.title}</h2>
                <span className="project-type">
                  <FaTag /> {project.type}
                </span>
              </div>
            </div>

            <div className="project-duration">
              <FaCalendarAlt /> {project.duration}
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-highlights">
              <h4>Key Features:</h4>
              <ul>
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="project-technologies">
              <h4>Technologies:</h4>
              <div className="tech-tags">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            {project.link && (
              <div className="project-link">
                <FaLink /> <a href={project.link.startsWith('http') ? project.link : `https://${project.link}`} target="_blank" rel="noopener noreferrer">{project.link}</a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects

