import React from 'react'
import './Skills.css';

function Skills() {
  return (
    <div className='skills'>
      <h1>Skills Section</h1>
      <div className="skills-storage">

        <div className="frontend-skills">
            <h3>Frontend skills</h3>
            <ol>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>React.js</li>
              <li>Bootstrap</li>
            </ol>
        </div>
        <div className="backend-skills">
          <h3>Backend skills</h3>
          <ol>
            <li>Node.js</li>
            <li>Express.js</li>
            {/* <li></li> */}
          </ol>
        </div>
        </div>
        {/* <hr /> */}
        <div className="skills-storage2">
        
        <div className="database-skills">
          <h3>Databases</h3>
          <ol>
            <li>MongoDB</li>
            {/* <li>Express.js</li> */}
            {/* <li></li> */}
          </ol>
        </div>
        <div className="other-skills">
        <h3>Others</h3>
          <ol>
            <li>Version Control : Github</li>
            <li>other libraries</li>
          </ol>
          </div>
          </div>
    </div>
  )
}

export default Skills
