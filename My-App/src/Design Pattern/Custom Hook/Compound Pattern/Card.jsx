

import './index.css'

export const Card = ({ children }) => {
  return <div className="card">{children}</div>
}

export const CardImage = ({ src }) => {
  return <img className="card-img" src={src} />
}

export const CardTitle = ({ title }) => {
  return <div className="card-title">{title}</div>
}

export const CardDescription = ({ description }) => {
  return <div className="card-description">{description}</div>
}

export const CardRating = ({ rating }) => {
  return <div className="card-rating">{rating}</div>
}