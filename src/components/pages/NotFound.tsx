import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import { applySeo } from '../../lib/seo'
import { road } from '../../lib/imagery'
import { Icon } from '../common/Icon'

export const NotFound = () => {
  const {
    t: { notFound },
    locale
  } = useLocale()
  useEffect(() => {
    applySeo({
      title: `${notFound.title} | José M. Salcido`,
      description: notFound.description,
      url: window.location.origin + window.location.pathname,
      image: road,
      lang: locale
    })
  }, [notFound, locale])
  return (
    <section className="lost">
      <div className="scenery">
        <img src={road} alt="" />
      </div>
      <div className="wrap">
        <hr aria-hidden="true" />
        <h1>
          {notFound.title}
          <em>.</em>
        </h1>
        <p>{notFound.description}</p>
        <div className="actions">
          <Link className="action" to="/">
            {notFound.ctaHome}
            <Icon name="arrow" size={19} />
          </Link>
          <Link className="quiet" to="/carta-stoica">
            <Icon name="letter" />
            {notFound.ctaNewsletter}
          </Link>
        </div>
      </div>
    </section>
  )
}
