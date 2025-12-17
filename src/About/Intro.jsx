import React from 'react'
import './Intro.css';
import shiv from '../assets/images/sh2.jpg';
// import shi from '../assets/images/'

function Intro() {
  return (
    <div className='aboutme'>
      <img src={shiv} alt="" className='myimg'></img>
      <div className="about-2">
        <h2>About Me</h2>
        <p>
            Hi,  I’m Shivam Rawat, a MERN Stack Web Developer <br /> passionate about building modern, responsive,
                        and scalable web applications. <br /><br /> I work across the full stack using MongoDB, Express.js, React,
                        and Node.js to create clean, efficient, and user-focused solutions.
                        <br />
                        I enjoy turning ideas into real-world applications, writing maintainable code, and continuously
                        learning new technologies to improve my craft.
        </p>
        
      </div>
      
    </div>
  )
}

export default Intro
