import { BadgeInfo, Building2, Cookie, Copyright, Scale, Server, ShieldCheck, TriangleAlert } from 'lucide-react'

export default function MentionsLegales() {
  const sections = [
    {
      id: 'editeur',
      icon: Building2,
      title: 'Éditeur du site',
      content: (
        <>
          <p>Le site <strong>www.onlyclik.com</strong> est édité par <strong>Only Cloz</strong>, EURL au capital de 1 000 €, exploitant le nom commercial <strong>OnlyClik</strong>.</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-mist p-4"><dt className="text-xs font-bold uppercase tracking-wider text-foreground/45">Siège social</dt><dd className="mt-1 text-foreground/80">310 route de la Lande, 37460 Genillé</dd></div>
            <div className="rounded-2xl bg-mist p-4"><dt className="text-xs font-bold uppercase tracking-wider text-foreground/45">RCS Tours</dt><dd className="mt-1 text-foreground/80">130 043 474</dd></div>
            <div className="rounded-2xl bg-mist p-4"><dt className="text-xs font-bold uppercase tracking-wider text-foreground/45">SIRET</dt><dd className="mt-1 text-foreground/80">130 043 474 00019</dd></div>
            <div className="rounded-2xl bg-mist p-4"><dt className="text-xs font-bold uppercase tracking-wider text-foreground/45">TVA intracommunautaire</dt><dd className="mt-1 text-foreground/80">FR23130043474</dd></div>
            <div className="rounded-2xl bg-mist p-4"><dt className="text-xs font-bold uppercase tracking-wider text-foreground/45">Téléphone</dt><dd className="mt-1"><a className="text-foreground/80 hover:text-primary" href="tel:+33615837561">06 15 83 75 61</a></dd></div>
            <div className="rounded-2xl bg-mist p-4"><dt className="text-xs font-bold uppercase tracking-wider text-foreground/45">Email</dt><dd className="mt-1"><a className="break-all text-foreground/80 hover:text-primary" href="mailto:contact@onlyclik.com">contact@onlyclik.com</a></dd></div>
          </dl>
        </>
      ),
    },
    {
      id: 'publication',
      icon: BadgeInfo,
      title: 'Directeur de la publication',
      content: <p>Paul Lelievre, gérant.</p>,
    },
    {
      id: 'hebergement',
      icon: Server,
      title: 'Hébergement',
      content: (
        <>
          <p><strong>OVH SAS</strong><br />2 rue Kellermann, 59100 Roubaix, France</p>
          <p className="mt-3">Téléphone : <a className="hover:text-primary" href="tel:1007">1007</a><br /><a className="hover:text-primary" href="https://www.ovhcloud.com" target="_blank" rel="noopener noreferrer">www.ovhcloud.com</a></p>
        </>
      ),
    },
    {
      id: 'propriete',
      icon: Copyright,
      title: 'Propriété intellectuelle',
      content: <p>Tous les contenus du site (textes, images, logos, graphismes, vidéos, structure) sont la propriété d’Only Cloz ou de ses partenaires. Toute reproduction, modification ou diffusion, même partielle, sans autorisation écrite préalable est interdite.</p>,
    },
    {
      id: 'donnees',
      icon: ShieldCheck,
      title: 'Données personnelles',
      content: (
        <>
          <p>Les informations envoyées via le formulaire de contact servent uniquement à répondre à votre demande et à vous recontacter. Elles ne sont ni vendues ni cédées à des tiers.</p>
          <p className="mt-4">Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de rectification, d’effacement, d’opposition et de portabilité de vos données. Pour l’exercer, écrivez à <a className="font-medium hover:text-primary" href="mailto:contact@onlyclik.com">contact@onlyclik.com</a>. Vous pouvez aussi déposer une réclamation auprès de la <a className="font-medium hover:text-primary" href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
          <p className="mt-4">Pour plus de détails, consultez notre <a className="font-medium text-primary" href="/politique-de-confidentialite">Politique de confidentialité</a>.</p>
        </>
      ),
    },
    {
      id: 'cookies',
      icon: Cookie,
      title: 'Cookies',
      content: <p>Le site utilise des cookies strictement nécessaires à son fonctionnement. Les cookies non essentiels ne sont déposés qu’après votre consentement, que vous pouvez retirer ou modifier à tout moment depuis le lien « Cookies » disponible en bas de page. Pour plus d’informations, consultez notre <a className="font-medium hover:text-primary" href="/politique-de-confidentialite/">Politique de confidentialité</a>.</p>,
    },
    {
      id: 'responsabilite',
      icon: TriangleAlert,
      title: 'Responsabilité',
      content: <p>Only Cloz s’efforce de fournir des informations exactes et à jour, sans pouvoir en garantir l’exhaustivité. Only Cloz ne peut être tenue responsable des dommages liés à l’utilisation du site ni du contenu des sites vers lesquels il renvoie.</p>,
    },
    {
      id: 'droit',
      icon: Scale,
      title: 'Droit applicable',
      content: <p>Les présentes mentions légales sont régies par le droit français. Tout litige relève des tribunaux compétents de Tours.</p>,
    },
  ]

  return (
    <main>
      <section className="container-page py-12 sm:py-16 lg:py-20">
        <header className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
            <Scale size={22} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Informations légales</p>
          <h1 className="mt-4 font-display text-[clamp(2.45rem,7vw,4.5rem)] leading-[1.02]">Mentions légales</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-foreground/65 sm:text-lg">
            Informations essentielles concernant l’éditeur et le fonctionnement du site OnlyClik.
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
