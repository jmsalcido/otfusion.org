import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import { Icon } from '../common/Icon'

const contactWebhook = import.meta.env.VITE_CONTACT_WEBHOOK

export const Contact = ({ standalone = false }: { standalone?: boolean }) => {
  const { t } = useLocale()
  const { contact } = t
  const { form } = contact
  const Title = standalone ? 'h1' : 'h2'
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const sending = status === 'submitting'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    const data = new FormData(event.currentTarget)
    if (data.get('context')) {
      setStatus('success')
      return
    }
    if (!contactWebhook) {
      setStatus('error')
      return
    }
    const payload = {
      full_name: data.get('name'),
      email: data.get('email'),
      focus: data.get('purpose'),
      description: data.get('message')
    }
    setStatus('submitting')
    try {
      const response = await fetch(contactWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      setStatus(response.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }
  return (
    <section className="area" id="contact" tabIndex={-1}>
      <div className="wrap split">
        <div>
          <hr aria-hidden="true" />
          <Title>
            {contact.title}
            <em>.</em>
          </Title>
          <p>{contact.description}</p>
          <div className="info">
            <div>
              <Icon name="clock" size={20} />
              {contact.response}
            </div>
            <div>
              <Icon name="chat" size={20} />
              {contact.languages}
            </div>
          </div>
        </div>
        {status === 'success' ? (
          <p className="success" role="status">
            {form.success}
          </p>
        ) : (
          <form onSubmit={handleSubmit} aria-busy={sending}>
            <div className="pair">
              <label>
                {form.name}
                <input name="name" autoComplete="name" required disabled={sending} />
              </label>
              <label>
                {form.email}
                <input name="email" type="email" autoComplete="email" required disabled={sending} />
              </label>
            </div>
            <input name="context" type="text" hidden tabIndex={-1} autoComplete="off" />
            <label>
              {form.purposeLabel}
              <span className="select">
                <select name="purpose" defaultValue="" required disabled={sending}>
                  <option value="" disabled>
                    {form.purposePrompt}
                  </option>
                  {form.purposeOptions.map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <Icon name="down" />
              </span>
            </label>
            <label>
              {form.message}
              <textarea name="message" rows={4} required disabled={sending} />
            </label>
            {status === 'error' && <p role="alert">{form.error}</p>}
            <div className="formfoot">
              <button type="submit" className="action" disabled={sending}>
                {sending ? form.sending : form.submit}
                <Icon name="arrow" size={19} />
              </button>
              <Link to="/privacy-policy">{t.footer.privacy}</Link>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
