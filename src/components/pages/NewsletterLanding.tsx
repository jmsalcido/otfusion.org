import { useEffect } from 'react'
import { useLocale } from '../../i18n/LocaleContext'
import { shoreline } from '../../lib/imagery'
import { applySeo } from '../../lib/seo'
import { NewsletterForm } from '../sections/Newsletter'

interface Props {
  pensarClaro?: boolean
  onSuccess?: () => void
}

export const NewsletterLanding = ({ pensarClaro = false, onSuccess }: Props) => {
  const { t, locale } = useLocale()
  const copy = pensarClaro ? t.pensarClaroLanding : t.newsletterLanding
  useEffect(() => {
    applySeo({
      title: `${copy.title} | José M. Salcido`,
      description: copy.subtitle,
      url: `https://www.otfusion.org/${pensarClaro ? 'pensar-claro' : 'carta-stoica'}`,
      image: shoreline,
      type: pensarClaro ? 'website' : 'article',
      lang: locale
    })
  }, [locale, copy, pensarClaro])
  return (
    <section className="letterpage">
      <div className="landscape">
        <img src={shoreline} alt="" />
      </div>
      <div className="wrap">
        <div>
          <hr aria-hidden="true" />
          <h1>
            {copy.title}
            <em>.</em>
          </h1>
          <p>{copy.subtitle}</p>
          <NewsletterForm
            button={pensarClaro ? t.pensarClaroLanding.formButton : undefined}
            onSuccess={onSuccess}
          />
        </div>
        <div className="topics">
          <h2>{t.newsletter.topics}</h2>
          <ul>
            {copy.highlights.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          {!pensarClaro && (
            <blockquote>
              “{t.newsletterLanding.quote}”<cite>{t.newsletterLanding.quoteAuthor}</cite>
            </blockquote>
          )}
        </div>
      </div>
    </section>
  )
}
