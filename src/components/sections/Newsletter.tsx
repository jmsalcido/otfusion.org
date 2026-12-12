import { type FormEvent, useState } from 'react'
import { useLocale } from '../../i18n/LocaleContext'
import { Icon } from '../common/Icon'

const site = import.meta.env.VITE_GHOST_SITE
const ghostEndpoint = site && `${site.replace(/\/$/, '')}/members/api/send-magic-link/`

export const NewsletterForm = ({
  button,
  onSuccess
}: {
  button?: string
  onSuccess?: () => void
}) => {
  const { t } = useLocale()
  const { newsletter } = t
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const sending = status === 'submitting'
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    const email = new FormData(event.currentTarget).get('email')?.toString().trim()
    if (!ghostEndpoint || !email) {
      setStatus('error')
      return
    }
    setStatus('submitting')
    try {
      const response = await fetch(ghostEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, emailType: 'subscribe' })
      })
      if (!response.ok) {
        setStatus('error')
        return
      }
    } catch {
      setStatus('error')
      return
    }
    setStatus('success')
    onSuccess?.()
  }
  if (status === 'success')
    return (
      <p role="status" className="success">
        {newsletter.success}
      </p>
    )
  return (
    <form className="mail" onSubmit={handleSubmit} aria-busy={sending}>
      <div>
        <label>
          {t.contact.form.email}
          <input
            name="email"
            type="email"
            placeholder={newsletter.placeholder}
            autoComplete="email"
            required
            disabled={sending}
          />
        </label>
        <button type="submit" className="action" disabled={sending}>
          {sending ? t.contact.form.sending : (button ?? newsletter.button)}
          <Icon name="arrow" size={19} />
        </button>
      </div>
      {status === 'error' && <p role="alert">{newsletter.error}</p>}
      <small>{newsletter.note}</small>
    </form>
  )
}

export const Newsletter = () => {
  const {
    t: { newsletter }
  } = useLocale()
  return (
    <section className="area" id="newsletter" tabIndex={-1}>
      <div className="wrap split">
        <div>
          <hr aria-hidden="true" />
          <h2>{newsletter.title}</h2>
          <p>{newsletter.description}</p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  )
}
