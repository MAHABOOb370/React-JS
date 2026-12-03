
import React from 'react'

const Header = () => {
  return (
    <header className="header" id="home">
      <p className="welcome">WELCOME TO MY PORTFOLIO</p>

      <h1>
        Hi, I'm <span>Mulla Mahaboob Basha</span>
      </h1>

      <h2>Python Developer | Fresher</h2>

      <p className="intro">
        I am a motivated Python Developer with knowledge of
        Python, Django, SQL, HTML, CSS, JavaScript and React.js.
        I enjoy building web applications and solving problems
        through code.
      </p>

      <div className="header-buttons">
        <a href="#projects" className="btn">
          View My Projects
        </a>

        <a href="#contact" className="btn btn-outline">
          Contact Me
        </a>
      </div>
    </header>
  )
}

export default Header
