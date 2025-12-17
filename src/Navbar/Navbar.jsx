import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <div className='navbar'>
        <nav>
            <ul>
                <li className='left-logo'><a href=""><h1>DIGITAL PORTFOLIO</h1></a></li>
                <li><a href=""><h2>About me</h2></a></li>
                <li><a href=""><h2>Download</h2></a></li>
                <li><a href=""><h2>Share</h2></a></li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar
