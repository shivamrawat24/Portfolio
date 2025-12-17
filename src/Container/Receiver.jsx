import React, { useState } from 'react'
import './Receiver.css';
import {Link} from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


function Receiver() {
    const[Page,setPage] = useState('')
  const clicked =()=>{
    alert(Page +" Assigning to project page")
  }
    setPage


  const thankyou=()=>{
    alert("Thankyou for your feedback!")
  }
  const mynum=()=>{
    alert("Contact/Whatsapp No is +919643860778 ")
  }
  const myemail=()=>{
    alert("E-MAIL me :  shivamrawt0985@gmail.com")
  }

  return (
    <div className='receiver'>
      {/* <Link></Link> */}
        <div className="link_container">
            <h2>Click below for more information</h2>
            <Link to='/projects'><button onClick={clicked} >Projects</button></Link>
            <Link to ='/skills'><button>Skills</button></Link>
            <Link to ='/education'><button>Education</button></Link>
        </div>
        <div className="accounts">
          <div className="sign-up">
              <div className="signing-page">
                <input type="email" id='email' placeholder='Enter Your E-mail Id' />
                <textarea id='usermassage' placeholder='Drop your massage here!'></textarea>
                {/* <input type="" id='username' placeholder='Enter Your UserName'/> */}
                <button className='userclick' onClick={thankyou}>Send</button>
              </div>
          </div>
          <div className="account-list">
              <ol>
             
                <li>
                <a href="https://github.com/shivamrawat24">
                <FontAwesomeIcon icon={['fab','github']} size='2x' />
                </a></li>
                <li>
                  <a href="https://www.linkedin.com/in/shivamrawat629/">
                  <FontAwesomeIcon icon={['fab','linkedin']} size='2x' />
                  </a></li>
                <li>
                <a href="https://www.instagram.com/shivam_rawat.24">
                <FontAwesomeIcon icon={['fab','instagram']} size='2x' />
                </a></li>

                <li> <a href=""><FontAwesomeIcon icon={['fas','phone']} size='2x' onClick={mynum} /></a></li>
                 <li><a href=""><FontAwesomeIcon icon={['fas','envelope']} size='2x' onClick={myemail}/></a></li>
            </ol>
          </div>
            
        </div>
        
    </div>
  )
}

export default Receiver
