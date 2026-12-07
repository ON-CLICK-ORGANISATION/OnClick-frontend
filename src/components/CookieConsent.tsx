import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const CONSENT_KEY = 'onlyclik_cookie_consent'

export type CookieConsentValue = 'accepted' | 'refused'

export function openCookiePreferences() {
  window.dispatchEvent(new CustomEvent('onlyclik-open-cookie-preferences'))
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY)
    if (saved !== 'accepted' && saved !== 'refused') setVisible(true)

    const openPreferences = () => {
      setExpanded(false)
      setVisible(true)
    }

    window.addEventListener('onlyclik-open-cookie-preferences', openPreferences)
    return () => window.removeEventListener('onlyclik-open-cookie-preferences', openPreferences)
  }, [])

  const saveConsent = (value: CookieConsentValue) => {
    window.localStorage.setItem(CONSENT_KEY, value)
    window.dispatchEvent(new CustomEvent('onlyclik-cookie-consent', { detail: value }))
    setExpanded(false)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      className="fixed bottom-3 left-3 right-3 z-[100] mx-auto max-w-3xl rounded-2xl border border-white/15 bg-[#0d1f26] p-5 text-white shadow-2xl sm:bottom-5 sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <h2 id="cookie-consent-title" className="font-display text-lg font-medium">Votre choix concernant les cookies</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Nous utilisons les cookies strictement nécessaires au fonctionnement du site. Avec votre accord,
            nous pouvons aussi utiliser des cookies facultatifs pour mesurer l’audience et améliorer nos contenus.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <button type="button" className="underline underline-offset-4 text-white/80 hover:text-white" onClick={() => setExpanded((value) => !value)}>
              {expanded ? 'Masquer les détails' : 'Personnaliser'}
            </button>
            <Link to="/politique-de-confidentialite/" className="underline underline-offset-4 text-white/80 hover:text-white" onClick={() => setVisible(false)}>
              Politique des cookies
            </Link>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button type="button" onClick={() => saveConsent('refused')} className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10">
            Tout refuser
          </button>
          <button type="button" onClick={() => saveConsent('accepted')} className="rounded-full bg-butter px-5 py-2.5 text-sm font-semibold text-butter-foreground transition-opacity hover:opacity-85">
            Tout accepter
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">Strictement nécessaires</h3>
              <span className="text-xs text-white/60">Toujours actifs</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/60">Permettent les fonctions essentielles du site et ne peuvent pas être désactivés.</p>
          </div>
          <div className="rounded-xl border border-white/10 p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">Mesure d’audience</h3>
              <span className="text-xs text-[#00D4F5]">Facultatif</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/60">Utilisé uniquement pour produire des statistiques anonymes sur l’usage du site.</p>
          </div>
        </div>
      )}
    </aside>
  )
}
