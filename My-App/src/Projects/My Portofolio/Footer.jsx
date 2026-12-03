
import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Mulla Mahaboob Basha
      </p>

      <p>Python Developer | React.js Portfolio</p>

      <a
        href="mailto:mullamabasha40@gmail.com"
        className="footer-link"
      >
        Email Me
      </a>
    </footer>
  )
}

export default Footer
