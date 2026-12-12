import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import { shoreline } from '../../lib/imagery'
import { useActiveSection } from '../../lib/scrollToSection'
import { applySeo } from '../../lib/seo'

export const PrivacyPolicy = () => {
  const {
    t: { privacyPolicy: policy },
    locale
  } = useLocale()
  const active = useActiveSection('.policy h2[id]')
  useEffect(() => {
    applySeo({
      title: `${policy.title} | OTFusion`,
      description: policy.intro,
      url: 'https://www.otfusion.org/privacy-policy',
      image: shoreline,
      lang: locale
    })
  }, [locale, policy])
  const sections = [...policy.sections, { title: policy.contactTitle, body: [policy.contactBody] }]
  const links = sections.map(({ title }, i) => (
    <Link
      key={title}
      to={`#section-${i + 1}`}
      aria-current={active === `section-${i + 1}` ? 'location' : undefined}
    >
      {title}
    </Link>
  ))
  return (
    <section className="area wrap" id="privacy">
      <hr aria-hidden="true" />
      <h1>{policy.title}</h1>
      <div className="updated">{policy.lastUpdated}</div>
      <div className="policy">
        <aside aria-label={policy.contents}>{links}</aside>
        <details>
          <summary>{policy.contents}</summary>
          {links}
        </details>
        <article>
          <p className="explain">{policy.intro}</p>
          {sections.map(({ title, body }, i) => (
            <section key={i}>
              <h2 id={`section-${i + 1}`} tabIndex={-1}>
                {title}
              </h2>
              {body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          <Link className="action" to="/contact">
            {policy.contactTitle}
          </Link>
        </article>
      </div>
    </section>
  )
}
