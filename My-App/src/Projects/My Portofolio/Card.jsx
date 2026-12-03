
import React from 'react'

const Card = ({ title, description, technologies }) => {
  return (
    <div className="project-card">
      <h3>{title}</h3>

      <p>{description}</p>

      <p className="technology">
        <strong>Technologies:</strong> {technologies}
      </p>

      <a href="#contact" className="project-link">
        Discuss Project →
      </a>
    </div>
  )
}

export default Card
