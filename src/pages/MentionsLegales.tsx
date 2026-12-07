export default function MentionsLegales() {
  const sections = [
    {
      title: 'Éditeur du site',
      content: (
        <>
          <p>Le site <strong>www.onlyclik.com</strong> est édité par <strong>Only Cloz</strong>, EURL au capital de 1 000 €, exploitant le nom commercial <strong>OnlyClik</strong>.</p>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            <div><dt className="font-semibold">Siège social</dt><dd>310 route de la Lande, 37460 Genillé</dd></div>
            <div><dt className="font-semibold">RCS Tours</dt><dd>130 043 474</dd></div>
            <div><dt className="font-semibold">SIRET</dt><dd>130 043 474 00019</dd></div>
            <div><dt className="font-semibold">TVA intracommunautaire</dt><dd>FR23130043474</dd></div>
            <div><dt className="font-semibold">Téléphone</dt><dd><a className="hover:text-primary" href="tel:+33615837561">06 15 83 75 61</a></dd></div>
            <div><dt className="font-semibold">Email</dt><dd><a className="hover:text-primary" href="mailto:contact@onlyclik.com">contact@onlyclik.com</a></dd></div>
          </dl>
        </>
      ),
    },
    {
      title: 'Directeur de la publication',
      content: <p>Paul Lelievre, gérant.</p>,
    },
    {
      title: 'Hébergement',
      content: (
        <>
          <p><strong>OVH SAS</strong><br />2 rue Kellermann, 59100 Roubaix, France</p>
          <p className="mt-3">Téléphone : <a className="hover:text-primary" href="tel:1007">1007</a><br /><a className="hover:text-primary" href="https://www.ovhcloud.com" target="_blank" rel="noopener noreferrer">www.ovhcloud.com</a></p>
        </>
      ),
    },
    {
      title: 'Propriété intellectuelle',
      content: <p>Tous les contenus du site (textes, images, logos, graphismes, vidéos, structure) sont la propriété d’Only Cloz ou de ses partenaires. Toute reproduction, modification ou diffusion, même partielle, sans autorisation écrite préalable est interdite.</p>,
    },
    {
      title: 'Données personnelles',
      content: (
        <>
          <p>Les informations envoyées via le formulaire de contact servent uniquement à répondre à votre demande et à vous recontacter. Elles ne sont ni vendues ni cédées à des tiers.</p>
          <p className="mt-4">Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de rectification, d’effacement, d’opposition et de portabilité de vos données. Pour l’exercer, écrivez à <a className="font-medium hover:text-primary" href="mailto:contact@onlyclik.com">contact@onlyclik.com</a>. Vous pouvez aussi déposer une réclamation auprès de la <a className="font-medium hover:text-primary" href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
          <p className="mt-4">Pour plus de détails, consultez notre Politique de confidentialité.</p>
        </>
      ),
    },
    {
      title: 'Cookies',
      content: <p>Le site utilise des cookies strictement nécessaires à son fonctionnement. Les cookies non essentiels ne sont déposés qu’après votre consentement, que vous pouvez retirer ou modifier à tout moment depuis le lien « Cookies » disponible en bas de page. Pour plus d’informations, consultez notre <a className="font-medium hover:text-primary" href="/politique-de-confidentialite/">Politique de confidentialité</a>.</p>,
    },
    {
      title: 'Responsabilité',
      content: <p>Only Cloz s’efforce de fournir des informations exactes et à jour, sans pouvoir en garantir l’exhaustivité. Only Cloz ne peut être tenue responsable des dommages liés à l’utilisation du site ni du contenu des sites vers lesquels il renvoie.</p>,
    },
    {
      title: 'Droit applicable',
      content: <p>Les présentes mentions légales sont régies par le droit français. Tout litige relève des tribunaux compétents de Tours.</p>,
    },
  ]

  return (
    <main>
      <section className="container-page py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Informations légales</p>
        <h1 className="mt-4 font-display text-[clamp(2.3rem,5.5vw,3.75rem)] leading-[1.05]">Mentions légales</h1>
        <p className="mt-5 text-base text-foreground/65">www.onlyclik.com</p>

        <div className="mt-10 space-y-5">
          {sections.map((section) => (
            <section key={section.title} className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl leading-tight">{section.title}</h2>
              <div className="mt-4 text-sm leading-7 text-foreground/75 sm:text-base">{section.content}</div>
            </section>
          ))}
        </div>
      </section>
    </main>
  )
}
