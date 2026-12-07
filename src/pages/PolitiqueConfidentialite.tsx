import { Cookie, Database, LockKeyhole, Scale, ShieldCheck, TimerReset, UserRoundCheck } from 'lucide-react'

export default function PolitiqueConfidentialite() {
  const sections = [
    {
      id: 'responsable',
      icon: ShieldCheck,
      title: 'Responsable du traitement',
      content: (
        <>
          <p>Les données personnelles collectées sur le site <strong>www.onlyclik.com</strong> sont traitées par <strong>Only Cloz</strong> (nom commercial OnlyClik), EURL au capital de 1 000 €, RCS Tours 130 043 474, 310 route de la Lande, 37460 Genillé, représentée par Paul Lelievre, gérant.</p>
          <p className="mt-4">Contact pour toute question sur vos données : <a className="font-medium hover:text-primary" href="mailto:contact@onlyclik.com">contact@onlyclik.com</a></p>
        </>
      ),
    },
    {
      id: 'donnees',
      icon: Database,
      title: 'Données collectées',
      content: (
        <>
          <p>Nous collectons uniquement les données que vous nous transmettez via le formulaire de contact ou par email :</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {['Nom et prénom', 'Adresse email', 'Numéro de téléphone', 'Nom de l’entreprise', 'Contenu de votre message'].map((item) => (
              <li key={item} className="rounded-xl bg-mist px-4 py-3 text-foreground/80">{item}</li>
            ))}
          </ul>
          <p className="mt-4">Nous collectons aussi des données de navigation (pages consultées, type d’appareil, adresse IP) via des cookies, uniquement avec votre accord pour les cookies non essentiels.</p>
        </>
      ),
    },
    {
      id: 'utilisation',
      icon: Scale,
      title: 'Pourquoi nous utilisons vos données',
      content: (
        <ul className="grid gap-3">
          {[
            'Répondre à votre demande et vous recontacter : votre consentement et les mesures précontractuelles prises à votre demande.',
            'Établir un devis et exécuter nos prestations : l’exécution du contrat.',
            'Mesurer l’audience du site et l’améliorer : votre consentement.',
            'Respecter nos obligations comptables et fiscales : une obligation légale.',
          ].map((item) => <li key={item} className="rounded-2xl border border-border/70 px-4 py-3">{item}</li>)}
        </ul>
      ),
    },
    {
      id: 'destinataires',
      icon: UserRoundCheck,
      title: 'Qui a accès à vos données',
      content: (
        <>
          <p>Vos données sont réservées à Only Cloz et à ses équipes. Elles ne sont jamais vendues ni louées. Elles peuvent être transmises uniquement aux prestataires techniques nécessaires au fonctionnement du site et de nos services :</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2"><li className="rounded-xl bg-mist px-4 py-3">OVH SAS, hébergeur du site (Roubaix, France)</li><li className="rounded-xl bg-mist px-4 py-3">Nos outils de gestion de la relation client et de téléphonie</li></ul>
        </>
      ),
    },
    {
      id: 'conservation',
      icon: TimerReset,
      title: 'Durée de conservation',
      content: (
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-mist p-4"><dt className="font-semibold">Demandes et prospects</dt><dd className="mt-1 text-foreground/70">3 ans à compter du dernier échange</dd></div>
          <div className="rounded-2xl bg-mist p-4"><dt className="font-semibold">Clients</dt><dd className="mt-1 text-foreground/70">Durée de la relation, puis 3 ans</dd></div>
          <div className="rounded-2xl bg-mist p-4"><dt className="font-semibold">Factures</dt><dd className="mt-1 text-foreground/70">10 ans</dd></div>
          <div className="rounded-2xl bg-mist p-4"><dt className="font-semibold">Cookies</dt><dd className="mt-1 text-foreground/70">13 mois maximum</dd></div>
        </dl>
      ),
    },
    {
      id: 'securite',
      icon: LockKeyhole,
      title: 'Sécurité',
      content: <p>Nous mettons en place des mesures techniques et organisationnelles pour protéger vos données : accès limité aux seules personnes qui en ont besoin, mots de passe robustes, hébergement sécurisé.</p>,
    },
    {
      id: 'droits',
      icon: UserRoundCheck,
      title: 'Vos droits',
      content: (
        <>
          <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants :</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {['Accès', 'Rectification', 'Effacement', 'Opposition et limitation', 'Portabilité', 'Retrait du consentement'].map((right) => (
              <div key={right} className="flex items-center gap-3 rounded-xl bg-mist px-4 py-3"><span className="size-2 rounded-full bg-primary" /><span>{right}</span></div>
            ))}
          </div>
          <p className="mt-5">Pour exercer ces droits, écrivez à <a className="font-medium hover:text-primary" href="mailto:contact@onlyclik.com">contact@onlyclik.com</a>. Nous répondons sous un mois maximum.</p>
          <p className="mt-4">Si vous estimez que vos droits ne sont pas respectés, vous pouvez déposer une réclamation auprès de la CNIL : <a className="font-medium hover:text-primary" href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.</p>
        </>
      ),
    },
    {
      id: 'cookies',
      icon: Cookie,
      title: 'Cookies',
      content: (
        <>
          <p>Conformément aux exigences européennes et à la réglementation applicable en France, les traceurs sont distingués selon leur finalité :</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border p-4"><strong>Strictement nécessaires</strong><p className="mt-2">Ils permettent au site de fonctionner correctement et ne nécessitent pas de consentement préalable.</p></div>
            <div className="rounded-2xl border border-border p-4"><strong>Cookies facultatifs</strong><p className="mt-2">Mesure d’audience, statistiques ou amélioration des fonctionnalités, bloqués jusqu’à votre consentement.</p></div>
          </div>
          <p className="mt-5">Lors de votre première visite, un bandeau vous permet d’accepter tous les cookies ou de les refuser. Vous pouvez rouvrir vos préférences depuis le lien « Cookies » visible en bas de page.</p>
          <p className="mt-4">Vous pouvez retirer votre accord à tout moment, avec effet pour l’avenir. Vous pouvez aussi supprimer les cookies ou les bloquer depuis les paramètres de votre navigateur.</p>
          <p className="mt-4">Le consentement est conservé pendant une durée limitée conformément aux recommandations applicables. Le délai maximal pour les cookies non essentiels est de 13 mois, après quoi votre accord pourra vous être de nouveau demandé.</p>
        </>
      ),
    },
    {
      id: 'modification',
      icon: Scale,
      title: 'Modification de la politique',
      content: <><p>Cette politique peut être mise à jour. La version en vigueur est celle publiée sur le site.</p><p className="mt-4 rounded-xl bg-mist px-4 py-3 font-medium">Dernière mise à jour : 7 décembre 2026.</p></>,
    },
  ]

  return (
    <main>
      <section className="container-page py-12 sm:py-16 lg:py-20">
        <header className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
            <ShieldCheck size={22} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Protection des données</p>
          <h1 className="mt-4 font-display text-[clamp(2.35rem,6.5vw,4.25rem)] leading-[1.02]">
            Politique de confidentialité <span className="text-primary">& RGPD</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-foreground/65 sm:text-lg">
            Découvrez simplement comment OnlyClik collecte, utilise, protège et conserve vos données personnelles.
          </p>
        </header>

        <nav className="mx-auto mt-8 flex max-w-4xl gap-2 overflow-x-auto pb-2" aria-label="Sommaire">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="shrink-0 rounded-full border border-border px-4 py-2 text-sm text-foreground/65 transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
            >
              {section.title}
            </a>
          ))}
        </nav>

        <article className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-border bg-card">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <section
                id={section.id}
                key={section.title}
                className={`scroll-mt-28 px-6 py-7 sm:px-9 sm:py-9 ${index !== sections.length - 1 ? 'border-b border-border' : ''}`}
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-mist text-primary sm:size-10">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-xl leading-tight sm:text-2xl">{section.title}</h2>
                    <div className="mt-3 max-w-3xl text-sm leading-7 text-foreground/70 sm:text-base">{section.content}</div>
                  </div>
                </div>
              </section>
            )
          })}
        </article>
      </section>
    </main>
  )
}
