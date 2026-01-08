import React from "react";
import "./Projects.css";
// import mern from'../assets/images/mern.jpg'
// import mern2 from'../assets/images/mern 2.jpg';
// import threeone from'../assets/images/htcsjs.png';
// import nodeimg from "../assets/images/node.png";
// import nodebackgroundimg from '../assets/images/nodebackground.jpg'
import Todo1 from '../assets/images/Todo1 (1).png';
import Todo2 from '../assets/images/Todo2.png';
import Todo3 from '../assets/images/Todo3.png';
import Agecal1 from '../assets/images/Agecal1.png'
import Agecal2 from '../assets/images/Agecal2.png'
import Agecal3 from '../assets/images/Agecal3.png'
import Budget1 from '../assets/images/Budget1.png'
import Budget2 from '../assets/images/Budget2.png'
import Budget3 from '../assets/images/Budget3.png'
import Budget4 from '../assets/images/Budget4.png'
import Pinch1 from '../assets/images/Pinch1.png'
import Pinch2 from '../assets/images/Pinch2.png'
import Pinch3 from '../assets/images/Pinch3.png'
import Pinch4 from '../assets/images/Pinch4.png'
import epic1 from '../assets/images/epic1.png'
import epic2 from '../assets/images/epic-2.png'
import epic3 from '../assets/images/epic2.png'
import fullstack1 from '../assets/images/fullstack1.png'
import fullstack2 from '../assets/images/fullstack2.png'
import fullstack3 from '../assets/images/fullstack3.png'
import { Carousel } from "bootstrap";   

function Projects() {
  return (
    <div className="projects">
      {/* <hr /> */}
      <div className="projects-holder">
        
          <legend>Frontend Development</legend>
        <div className="project-row">
          <div
            id="carouselExampleDark"
            className="carousel carousel-dark slide"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleDark"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleDark"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleDark"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active" data-bs-interval="10000">
                <img src={Todo1} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>To-do App</h5> */}
                  {/* <p>
                    
                   this is projects visual presentation..
                  </p> */}
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="2000">
                <img src={Todo2} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>To-do App</h5> */}
                  {/* <p>
                   this is projects visual presentation..
                  </p> */}
                </div>
              </div>
              <div className="carousel-item">
                <img src={Todo3} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>To-do App</h5> */}
                  {/* <p>
                   this is projects visual presentation..
                  </p> */}
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleDark"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleDark"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          <div
            id="carouselExample"
            className="carousel carousel-dark slide"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active" data-bs-interval="10000">
                <img src={Agecal1} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  <h5>Age Calculator</h5>
                  {/* <p>
                    Some representative placeholder content for the first slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="2000">
                <img src={Agecal2} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  <h5>Age Calculator</h5>
                  {/* <p>
                    Some representative placeholder content for the second
                    slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item">
                <img src={Agecal3} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  <h5>Age Calculator</h5>
                  {/* <p>
                    Some representative placeholder content for the third slide.
                  </p> */}
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExample"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExample"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          <div
            id="carouselExampleLight"
            className="carousel carousel-dark slide"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleLight"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleLight"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleLight"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleLight"
                data-bs-slide-to="3"
                aria-label="Slide 4"
              ></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active" data-bs-interval="10000">
                <img src={Budget1} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>Budget Tracker</h5> */}
                  {/* <p>
                    Some representative placeholder content for the first slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="2000">
                <img src={Budget2} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>Budget Tracker</h5> */}
                  {/* <p>
                    Some representative placeholder content for the second
                    slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item">
                <img src={Budget3} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>Budget Tracker</h5> */}
                  {/* <p>
                    Some representative placeholder content for the third slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="2000">
                <img src={Budget4} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>Budget Tracker</h5> */}
                  {/* <p>
                    Some representative placeholder content for the second
                    slide.
                  </p> */}
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleLight"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleLight"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
          
        </div>
        {/* source section  */}
        <h2>Click for github live</h2>
        <div className="source">

          <a href="https://shivamrawat24.github.io/Schedule-maker/"><button>TO-DO Application</button></a>
          <a href="https://shivamrawat24.github.io/Age-Calculator/"><button>Age Calculator</button></a>
          <a href="https://shivamrawat24.github.io/Budget-Tracker/"><button>Budget Tracker</button></a>
          {/* <a href=""><button>source code</button></a>
          <a href=""><button>source code</button></a> */}
        </div>

        <div className="project-row2">

          <div
            id="carousel-4"
            className="carousel carousel-dark slide"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carousel-4"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carousel-4"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carousel-4"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active" data-bs-interval="10000">
                <img src={epic1} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>E-commerce </h5> */}
                  {/* <p>
                    Some representative placeholder content for the first slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="2000">
                <img src={epic2} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>E-commerce </h5> */}
                  {/* <p>
                    Some representative placeholder content for the second
                    slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item">
                <img src={epic3} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  <h5>E-commerce </h5>
                  {/* <p>
                    Some representative placeholder content for the third slide.
                  </p> */}
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carousel-4"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carousel-4"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          <div
            id="carousel-5"
            className="carousel carousel-dark slide"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carousel-5"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carousel-5"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carousel-5"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
              <button
                type="button"
                data-bs-target="#carousel-5"
                data-bs-slide-to="3"
                aria-label="Slide 4"
              ></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active" data-bs-interval="10000">
                <img src={Pinch1} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>Pinch of yum</h5> */}
                  {/* <p>
                    Some representative placeholder content for the first slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="2000">
                <img src={Pinch2} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>Pinch of yum</h5> */}
                  {/* <p>
                    Some representative placeholder content for the second
                    slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item">
                <img src={Pinch3} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  {/* <h5>Pinch of yum</h5> */}
                  {/* <p>
                    Some representative placeholder content for the third slide.
                  </p> */}
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="2000">
                <img src={Pinch4} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  <h5>Pinch of yum</h5>
                  {/* <p>
                    Some representative placeholder content for the second
                    slide.
                  </p> */}
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carousel-5"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carousel-5"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          
        </div>
        <h2>Click for github live</h2>
        <div className="source">
          <a href="https://github.com/shivamrawat24/E-commerce-Frontend"><button>E-commerce(Frontend)</button></a>
          <a href="https://shivamrawat24.github.io/Pinch-of-yum/"><button>Pinch of yum</button></a>
          {/* <a href=""><button>source code</button></a>
          <a href=""><button>source code</button></a> */}
        </div>
        <hr />

        <fieldset>
          <legend>Full-stack Development</legend>
          
        <div id="carouselfullstack1" className="carousel carousel-dark slide">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselfullstack1" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselfullstack1" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselfullstack1" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active" data-bs-interval="10000">
              <img src={fullstack1} className="d-block w-100" alt="..."/>
              <div className="carousel-caption d-none d-md-block">
                {/* <h5>First slide label</h5>
                <p>Some representative placeholder content for the first slide.</p> */}
              </div>
            </div>
            <div className="carousel-item" data-bs-interval="2000">
              <img src={fullstack2} className="d-block w-100" alt="..."/>
              <div className="carousel-caption d-none d-md-block">
                {/* <h5>Second slide label</h5>
                <p>Some representative placeholder content for the second slide.</p> */}
              </div>
            </div>
            <div className="carousel-item">
              <img src={fullstack3} className="d-block w-100" alt="..."/>
              <div className="carousel-caption d-none d-md-block">
                {/* <h5>Third slide label</h5>
                <p>Some representative placeholder content for the third slide.</p> */}
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselfullstack1" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselfullstack1" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
        <h2>Click for Project source</h2>
        <div className="source">
          <a href="https://github.com/shivamrawat24/Todo-MERN"><button>E-commerce(Full stack)</button></a>
          {/* <a href="https://shivamrawat24.github.io/Pinch-of-yum/"><button>Pinch of yum</button></a> */}
          {/* <a href=""><button>source code</button></a>
          <a href=""><button>source code</button></a> */}
        </div>

        </fieldset>
      </div>
      <div className="tech-holder">
        <h2>Tech used in Projects</h2>
        <ul>
          <h5>Frontend tech</h5>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>Bootstrap</li>
          <li>React.js</li>
          <br />
          <h5>Backend tech</h5>
          <li>Node.js</li>
          <li>Express.js</li>
          <li>JavaScript</li>
          <li>Bootstrap</li>
          <li>React.js</li>
            <br />
            <h5>Databases</h5>
          <li>Mongo DB</li>
        </ul>
      </div>
    </div>
  );
}

export default Projects;
