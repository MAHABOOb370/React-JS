
import React from 'react'
import Navbar from './Projects/My Portofolio/Navbar.jsx'
import Header from './Projects/My Portofolio/Header.jsx'
import Card from './Projects/My Portofolio/Card.jsx'
import Footer from './Projects/My Portofolio/Footer.jsx'

const App = () => {
  const skills = [
    'Python',
    'Django',
    'SQL',
    'MySQL',
    'SQLite',
    'HTML5',
    'CSS3',
    'JavaScript',
    'React.js',
    'OOP',
    'CRUD Operations',
    'REST API Basics'
  ]

  const projects = [
    {
      title: 'Student Record Management System',
      description:
        'Add, update, delete and search student information through a simple interface.',
      technologies: 'Python, SQL, HTML, CSS, JavaScript'
    },
    {
      title: 'Library Management System',
      description:
        'Manage books and members, issue and return books, and search the catalog.',
      technologies: 'Python, SQL, HTML, CSS, JavaScript'
    },
    {
      title: 'Personal Expense Tracker',
      description:
        'Record daily expenses, categorize spending and generate monthly summaries.',
      technologies: 'Python, SQL, HTML, CSS, JavaScript'
    },
    {
      title: 'Employee Database System',
      description:
        'Manage employee records and search salary and department information.',
      technologies: 'Python, SQL, HTML, CSS, JavaScript'
    }
  ]

  return (
    <div>
      <Navbar />

      <Header />

      <section className="section" id="about">
        <h2>About Me</h2>

        <p>
          I am a Python Developer fresher with a background
          in Electrical and Electronics Engineering. I have
          knowledge of backend development, databases and
          frontend technologies. I am eager to contribute
          to a development team and continue learning.
        </p>
      </section>

      <section className="section" id="skills">
        <h2>Technical Skills</h2>

        <div className="skills-container">
          {skills.map((skill) => (
            <span className="skill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <h2>My Projects</h2>

        <div className="projects-container">
          {projects.map((project) => (
            <Card
              key={project.title}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
            />
          ))}
        </div>
      </section>

      <section className="section" id="education">
        <h2>Education</h2>

        <div className="education-card">
          <h3>B.Tech - Electrical & Electronics Engineering</h3>
          <p>Sanskrithi School of Engineering, Andhra Pradesh</p>
          <p>2022 - 2026</p>
        </div>

        <div className="education-card">
          <h3>Intermediate - MPC</h3>
          <p>AP Model Junior College</p>
          <p>2020 - 2022</p>
        </div>

        <div className="education-card">
          <h3>SSC</h3>
          <p>AP Model High School</p>
          <p>2019 - 2020</p>
        </div>
      </section>

      <section className="section contact" id="contact">
        <h2>Contact Me</h2>

        <p>Let's connect and discuss opportunities.</p>

        <p>
          Email:{' '}
          <a href="mailto:mullamabasha40@gmail.com">
            mullamabasha40@gmail.com
          </a>
        </p>

        <p>Location: Banaganapalli, Andhra Pradesh</p>
      </section>

      <Footer />
    </div>
  )
}

export default App
