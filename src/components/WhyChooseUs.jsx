import { iconMap } from './Icons.jsx'
import { benefits } from '../data/content.js'
import './WhyChooseUs.css'

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section section--mist why" aria-labelledby="why-title">
      <div className="container why__grid">
        <div className="why__intro">
          <h2 id="why-title">Why businesses choose Kiln</h2>
          <p className="lede">
            Clear prices, a firm launch date, and a site you fully own. No jargon and no surprises.
          </p>
        </div>

        <ul className="why__list">
          {benefits.map(({ icon, title, text }) => {
            const Icon = iconMap[icon]
            return (
              <li key={title} className="benefit">
                <span className="benefit__icon">
                  <Icon size={24} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
