import { useLocale } from '../../i18n/LocaleContext'
import { SectionHeader } from '../common/SectionHeader'
import { Icon } from '../common/Icon'

export const Ventures = () => {
  const {
    t: { ventures }
  } = useLocale()
  return (
    <section className="area" id="ventures" tabIndex={-1}>
      <div className="wrap">
        <SectionHeader title={ventures.title} />
        <div className="ventures">
          {ventures.items.map(({ name, link, imageUrl, role, summary }) => (
            <article key={name}>
              <img src={imageUrl} alt="" loading="lazy" />
              <div className="identity">
                <h3>{name}</h3>
                <div>{role}</div>
              </div>
              <p>{summary}</p>
              <a href={link.url} target="_blank" rel="noreferrer">
                {link.label}
                <Icon name="external" size={17} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
