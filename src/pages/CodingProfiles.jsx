import { FaCode, FaExternalLinkAlt } from 'react-icons/fa'
import { SiCodechef, SiCodeforces, SiLeetcode, SiGeeksforgeeks } from 'react-icons/si'
import './CodingProfiles.css'

const CodingProfiles = () => {
  const profiles = [
    {
      platform: 'LeetCode',
      username: 'manojsaroj2255',
      icon: <SiLeetcode />,
      color: '#FFA116',
      link: 'https://leetcode.com/manojsaroj2255/',
      description: 'Practice coding interview questions and improve problem-solving'
    },
    {
      platform: 'CodeChef',
      username: 'manojsaroj2255',
      icon: <SiCodechef />,
      color: '#5B4638',
      link: 'https://www.codechef.com/users/manojsaroj2255',
      description: 'Competitive programming platform for improving problem-solving skills'
    },
    {
      platform: 'Codeforces',
      username: 'ManojSaroj',
      icon: <SiCodeforces />,
      color: '#1F8ACB',
      link: 'https://codeforces.com/profile/ManojSaroj',
      description: 'Participate in contests and solve algorithmic problems'
    },
    {
      platform: 'GeeksforGeeks',
      username: 'manojsaroj2255',
      icon: <SiGeeksforgeeks />,
      color: '#2F8D46',
      link: 'https://auth.geeksforgeeks.org/user/manojsaroj2255',
      description: 'Learn data structures, algorithms, and programming concepts'
    },
    {
      platform: 'GitHub',
      username: 'ManojSaroj',
      icon: <FaCode />,
      color: '#181717',
      link: 'https://github.com/ManojSaroj',
      description: 'View my code repositories and open-source contributions'
    }
  ]

  return (
    <div className="container">
      <h1 className="page-title">Coding Profiles</h1>
      
      <div className="profiles-intro glass fade-in-up">
        <p className="intro-text">
          I actively participate in competitive programming and coding challenges across various platforms. 
          With 100+ problems solved, I continuously work on improving my problem-solving skills and algorithmic thinking.
        </p>
      </div>

      <div className="profiles-grid">
        {profiles.map((profile, index) => (
          <a
            key={index}
            href={profile.link}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-card glass fade-in-up"
          >
            <div className="profile-header">
              <div className="profile-icon" style={{ color: profile.color }}>
                {profile.icon}
              </div>
              <div className="profile-info">
                <h2 className="profile-platform">{profile.platform}</h2>
                <p className="profile-username">@{profile.username}</p>
              </div>
              <FaExternalLinkAlt className="external-link-icon" />
            </div>
            <p className="profile-description">{profile.description}</p>
            <div className="profile-footer">
              <span className="visit-link">Visit Profile</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

export default CodingProfiles

