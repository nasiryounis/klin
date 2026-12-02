import Avatar from './Avatar.jsx'
import { StarIcon } from './Icons.jsx'
import { palette as P } from '../data/palette.js'
import { testimonials } from '../data/content.js'
import './Testimonials.css'

function Stars({ rating }) {
  return (
    <div className="stars" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          key={i}
          size={22}
          fill={i < rating ? P.sun : 'none'}
          stroke={P.ink}
          strokeWidth={1.6}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-head">
          <h2 id="testimonials-title">What clients say</h2>
          <p className="lede">Feedback from the owners we have built for.</p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map(({ featured, rating, quote, name, role, avatar }) => (
            <figure key={name} className={`testimonial${featured ? ' testimonial--featured' : ''}`}>
              <Stars rating={rating} />
              <blockquote>
                <p>{quote}</p>
              </blockquote>
              <figcaption>
                <Avatar {...avatar} size={featured ? 60 : 52} label={`Portrait of ${name}`} />
                <span>
                  <strong>{name}</strong>
                  <span className="testimonial__role">{role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
