import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import { road } from '../../lib/imagery'
import { Icon } from '../common/Icon'

export const Hero = () => {
  const {
    t: { hero }
  } = useLocale()
  return (
    <section id="home" className="hero" tabIndex={-1}>
      <div className="scenery">
        <img src={road} alt="" fetchPriority="high" />
      </div>
      <div className="wrap">
        <div className="intro">
          <hr aria-hidden="true" />
          <h1>
            {hero.title.map((line, i) => (
              <span key={line}>
                {i > 0 && ' '}
                {line}
              </span>
            ))}
            <em>.</em>
          </h1>
          <p>{hero.subtitle}</p>
          <div className="actions">
            <Link to="/#contact" className="action">
              {hero.primaryCta}
              <Icon name="arrow" size={19} />
            </Link>
            <Link to="/#newsletter" className="quiet">
              <Icon name="letter" size={19} />
              {hero.secondaryCta}
            </Link>
          </div>
          <div className="loc">
            <Icon name="pin" size={17} />
            Hermosillo, MX <span>·</span> {hero.highlight}
          </div>
        </div>
      </div>
    </section>
  )
}
