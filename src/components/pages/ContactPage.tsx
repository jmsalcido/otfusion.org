import { useEffect } from 'react'
import { useLocale } from '../../i18n/LocaleContext'
import { applySeo } from '../../lib/seo'
import { road } from '../../lib/imagery'
import { Contact } from '../sections/Contact'

export const ContactPage = () => {
  const { t, locale } = useLocale()
  useEffect(() => {
    applySeo({
      title: `${t.nav.contact} | José M. Salcido`,
      description: t.contact.description + ' ' + t.contact.response,
      url: 'https://www.otfusion.org/contact',
      image: road,
      lang: locale
    })
  }, [t, locale])
  return <Contact standalone />
}
