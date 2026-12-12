import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'

export const Footer = () => {
  const { t } = useLocale()
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} José M. Salcido</span>
        <Link to="/privacy-policy">{t.footer.privacy}</Link>
      </div>
    </footer>
  )
}
